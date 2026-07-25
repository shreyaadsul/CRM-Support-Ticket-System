from app import app
from models import Ticket

with app.app_context():
    tickets = Ticket.query.all()

    print("Total tickets:", len(tickets))

    for ticket in tickets:
        print(ticket.ticket_id, ticket.customer_name, ticket.subject)