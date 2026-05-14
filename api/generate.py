from http.server import BaseHTTPRequestHandler
import json
import os
import traceback
import google.generativeai as genai

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            if not post_data:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Empty request body"}).encode('utf-8'))
                return
                
            data = json.loads(post_data.decode('utf-8'))
            
            api_key = os.environ.get("GEMINI_API_KEY")
            if not api_key:
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "GEMINI_API_KEY is not set"}).encode('utf-8'))
                return
                
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('gemini-1.5-flash')
            
            prompt = f"""Generate a {data.get('days')}-day travel itinerary for {data.get('destination')}. 
            Travel type: {data.get('travelType')}. 
            Budget: {data.get('budget')}. 
            Preferred activities: {data.get('activities', 'general sightseeing')}.
            
            Return the response strictly in JSON format matching this exact structure:
            {{
              "itinerary": [
                {{
                  "day": 1,
                  "morning": {{ "place": "Name of place", "description": "Brief description" }},
                  "afternoon": {{ "place": "Name of place", "description": "Brief description" }},
                  "evening": {{ "place": "Name of place", "description": "Brief description" }}
                }}
              ]
            }}
            """
            
            response = model.generate_content(prompt)
            text = response.text.strip()
            
            # Clean up potential markdown formatting from the response
            if text.startswith('```json'):
                text = text[7:]
            if text.startswith('```'):
                text = text[3:]
            if text.endswith('```'):
                text = text[:-3]
            text = text.strip()
            
            parsed_data = json.loads(text)
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(parsed_data).encode('utf-8'))
            
        except Exception as e:
            # Print to stderr so it shows up in Vercel Runtime Logs
            traceback.print_exc()
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            error_response = json.dumps({"error": "Failed to generate itinerary", "details": repr(e)})
            self.wfile.write(error_response.encode('utf-8'))
            
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
