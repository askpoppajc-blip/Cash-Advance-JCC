import os

from fastapi import FastAPI, APIRouter, Request, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel


RECIPIENT_EMAIL = "mail@ezpayamerica.com"
SENDER_EMAIL = "contact@ezpayamerica.com"  # verified SendGrid sender


class ApplicationForm(BaseModel):
    fundingAmount: str
    monthlyRevenue: str
    businessName: str
    fullName: str
    email: str
    phone: str


def create_app(static_dir: str) -> FastAPI:
    api = APIRouter()

    @api.get("/health")
    def health():
        return {"ok": True}

    @api.post("/apply")
    async def submit_application(form: ApplicationForm):
        api_key = os.environ.get("Send_grid_3")
        if not api_key:
            raise HTTPException(status_code=500, detail="Email service not configured. Please add Send_grid_3 secret.")

        try:
            import sendgrid
            from sendgrid.helpers.mail import Mail

            html_body = f"""
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
              <h1 style="color: #16a34a; margin-bottom: 4px;">New Funding Application</h1>
              <p style="color: #666; margin-bottom: 32px;">Submitted via EzCash For Business</p>
              <table style="width:100%; border-collapse: collapse;">
                <tr style="background:#f9fafb;"><td style="padding:12px 16px; font-weight:bold; width:40%;">Funding Amount</td><td style="padding:12px 16px;">{form.fundingAmount}</td></tr>
                <tr><td style="padding:12px 16px; font-weight:bold;">Monthly Revenue</td><td style="padding:12px 16px;">{form.monthlyRevenue}</td></tr>
                <tr style="background:#f9fafb;"><td style="padding:12px 16px; font-weight:bold;">Business Name</td><td style="padding:12px 16px;">{form.businessName}</td></tr>
                <tr><td style="padding:12px 16px; font-weight:bold;">Full Name</td><td style="padding:12px 16px;">{form.fullName}</td></tr>
                <tr style="background:#f9fafb;"><td style="padding:12px 16px; font-weight:bold;">Email</td><td style="padding:12px 16px;"><a href="mailto:{form.email}">{form.email}</a></td></tr>
                <tr><td style="padding:12px 16px; font-weight:bold;">Phone</td><td style="padding:12px 16px;">{form.phone}</td></tr>
              </table>
              <p style="margin-top:32px; color:#999; font-size:12px;">EzCash For Business — Automated Application Notification</p>
            </div>
            """

            message = Mail(
                from_email=SENDER_EMAIL,
                to_emails=RECIPIENT_EMAIL,
                subject=f"New Funding Application — {form.businessName} ({form.fundingAmount})",
                html_content=html_body,
            )
            sg = sendgrid.SendGridAPIClient(api_key=api_key)
            response = sg.send(message)

            if response.status_code not in (200, 202):
                raise HTTPException(status_code=502, detail="Failed to send email notification.")

        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Email error: {str(e)}")

        return {"ok": True, "message": "Application received."}

    app = FastAPI()
    app.include_router(api, prefix="/api")

    if os.path.isdir(static_dir):
        assets_dir = os.path.join(static_dir, "assets")
        if os.path.isdir(assets_dir):
            app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

        @app.get("/{path:path}")
        async def spa_fallback(request: Request, path: str):
            file_path = os.path.join(static_dir, path)
            if path and os.path.isfile(file_path):
                return FileResponse(file_path)
            return FileResponse(
                os.path.join(static_dir, "index.html"),
                headers={
                    "Cache-Control": "no-cache, no-store, must-revalidate",
                    "Pragma": "no-cache",
                    "Expires": "0",
                },
            )

    return app
