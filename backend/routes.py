import re
from datetime import datetime
from flask import Blueprint, request, jsonify
from sqlalchemy import or_
from config import db
from models import Ticket, Note

# Flask Blueprint named api_bp
api_bp = Blueprint('api_bp', __name__, url_prefix='/api')


def generate_next_ticket_id():
    """
    Generates the next sequential ticket ID in the format TKT-001, TKT-002, etc.
    """
    latest_ticket = Ticket.query.order_by(Ticket.id.desc()).first()
    if not latest_ticket:
        return "TKT-001"

    # Extract trailing digits from latest ticket_id
    match = re.search(r'(\d+)$', latest_ticket.ticket_id or '')
    if match:
        next_num = int(match.group(1)) + 1
    else:
        next_num = latest_ticket.id + 1

    return f"TKT-{next_num:03d}"


@api_bp.route('/tickets', methods=['POST'])
def create_ticket():
    """
    POST /api/tickets
    Creates a new support ticket.
    """
    data = request.get_json(silent=True)

    # Validate JSON payload and required fields
    if not data or not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    required_fields = ['customer_name', 'customer_email', 'subject', 'description']
    for field in required_fields:
        val = data.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            return jsonify({
                "success": False,
                "message": "All fields are required."
            }), 400

    try:
        ticket_id = generate_next_ticket_id()

        new_ticket = Ticket(
            ticket_id=ticket_id,
            customer_name=data['customer_name'].strip(),
            customer_email=data['customer_email'].strip(),
            subject=data['subject'].strip(),
            description=data['description'].strip(),
            status='Open'
        )

        db.session.add(new_ticket)
        db.session.commit()

        return jsonify({
            "success": True,
            "ticket_id": ticket_id,
            "message": "Ticket created successfully."
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500


@api_bp.route('/tickets', methods=['GET'])
def get_tickets():
    """
    GET /api/tickets
    Retrieves all support tickets ordered by newest first.
    Supports optional query parameters: 'search' and 'status'.
    """
    try:
        query = Ticket.query

        # Filter by status if provided
        status_param = request.args.get('status', '').strip()
        if status_param:
            query = query.filter(Ticket.status == status_param)

        # Search across ticket_id, customer_name, customer_email, and subject
        search_param = request.args.get('search', '').strip()
        if search_param:
            search_pattern = f"%{search_param}%"
            query = query.filter(
                or_(
                    Ticket.ticket_id.ilike(search_pattern),
                    Ticket.customer_name.ilike(search_pattern),
                    Ticket.customer_email.ilike(search_pattern),
                    Ticket.subject.ilike(search_pattern)
                )
            )

        # Order by newest first
        tickets = query.order_by(Ticket.created_at.desc(), Ticket.id.desc()).all()

        tickets_data = [
            {
                "ticket_id": t.ticket_id,
                "customer_name": t.customer_name,
                "customer_email": t.customer_email,
                "subject": t.subject,
                "status": t.status,
                "created_at": t.created_at.isoformat() if t.created_at else ""
            }
            for t in tickets
        ]

        return jsonify({
            "success": True,
            "count": len(tickets_data),
            "tickets": tickets_data
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500


@api_bp.route('/tickets/<ticket_id>', methods=['GET'])
def get_ticket_by_id(ticket_id):
    """
    GET /api/tickets/<ticket_id>
    Retrieves details for a specific ticket including its associated notes (oldest first).
    """
    try:
        ticket = Ticket.query.filter_by(ticket_id=ticket_id).first()

        if not ticket:
            return jsonify({
                "success": False,
                "message": "Ticket not found."
            }), 404

        # Sort notes by oldest first
        sorted_notes = sorted(ticket.notes, key=lambda n: (n.created_at, n.id))

        notes_data = [
            {
                "id": n.id,
                "note": n.note,
                "created_at": n.created_at.isoformat() if n.created_at else ""
            }
            for n in sorted_notes
        ]

        ticket_data = {
            "ticket_id": ticket.ticket_id,
            "customer_name": ticket.customer_name,
            "customer_email": ticket.customer_email,
            "subject": ticket.subject,
            "description": ticket.description,
            "status": ticket.status,
            "created_at": ticket.created_at.isoformat() if ticket.created_at else "",
            "updated_at": ticket.updated_at.isoformat() if ticket.updated_at else "",
            "notes": notes_data
        }

        return jsonify({
            "success": True,
            "ticket": ticket_data
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500


@api_bp.route('/tickets/<ticket_id>', methods=['PUT'])
def update_ticket(ticket_id):
    """
    PUT /api/tickets/<ticket_id>
    Updates a ticket's status and/or appends a new note to the ticket.
    """
    try:
        ticket = Ticket.query.filter_by(ticket_id=ticket_id).first()

        if not ticket:
            return jsonify({
                "success": False,
                "message": "Ticket not found."
            }), 404

        data = request.get_json(silent=True)
        if data is None:
            data = {}

        allowed_statuses = ["Open", "In Progress", "Closed"]

        # Validate and update status if provided
        if "status" in data and data["status"] is not None:
            new_status = data["status"]
            if isinstance(new_status, str):
                new_status = new_status.strip()

            if new_status not in allowed_statuses:
                return jsonify({
                    "success": False,
                    "message": f"Invalid status. Allowed values are: {', '.join(allowed_statuses)}"
                }), 400

            ticket.status = new_status

        # Create note if provided and non-empty
        if "note" in data and data["note"] is not None:
            note_content = str(data["note"]).strip()
            if note_content:
                new_note = Note(
                    ticket_id=ticket.id,
                    note=note_content
                )
                db.session.add(new_note)

        # Update updated_at timestamp
        ticket.updated_at = datetime.utcnow()

        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Ticket updated successfully."
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500
