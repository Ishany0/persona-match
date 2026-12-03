import smtplib, ssl

USER = "ishanyasharma3@gmail.com"
PASSWORD = "qbmcbuculovwdgrf"
TO = "isharma4_be24@thapar.edu"
MSG = f"Subject: SMTP test\nFrom: {USER}\nTo: {TO}\n\nIt works."

print("--- Port 587 (STARTTLS) ---")
try:
    s = smtplib.SMTP("smtp.gmail.com", 587, timeout=15)
    s.set_debuglevel(1)
    s.ehlo(); s.starttls(context=ssl.create_default_context()); s.ehlo()
    s.login(USER, PASSWORD); s.sendmail(USER, TO, MSG); s.quit()
    print("587 OK")
except Exception as e:
    print("587 FAILED:", repr(e))

print("--- Port 465 (SSL) ---")
try:
    s = smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=15, context=ssl.create_default_context())
    s.set_debuglevel(1)
    s.login(USER, PASSWORD); s.sendmail(USER, TO, MSG); s.quit()
    print("465 OK")
except Exception as e:
    print("465 FAILED:", repr(e))