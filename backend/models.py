from datetime import datetime
from config import db

class Ticket(db.Model):
    """
    Ticket Model representing customer support/CRM tickets.
    """
    __tablename__ = 'tickets'

    id = db.Column(db.Integer, primary_key=True)
    ticket_id = db.Column(db.String(50), unique=True, nullable=False)
    customer_name = db.Column(db.String(100), nullable=False)
    customer_email = db.Column(db.String(120), nullable=False)
    subject = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), nullable=False, default="Open")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # One Ticket has many Notes
    notes = db.relationship('Note', backref='ticket', lazy=True, cascade='all, delete-orphan')

    def __repr__(self):
        return f"<Ticket {self.ticket_id} - {self.subject} ({self.status})>"


class Note(db.Model):
    """
    Note Model representing internal notes/comments attached to a Ticket.
    """
    __tablename__ = 'notes'

    id = db.Column(db.Integer, primary_key=True)
    ticket_id = db.Column(db.Integer, db.ForeignKey('tickets.id'), nullable=False)
    note = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def __repr__(self):
        return f"<Note {self.id} for Ticket ID {self.ticket_id}>"
