from flask import Flask, jsonify, request
from flask_cors import CORS
from models.database import db, MunicipalProject, RealEstateListing, GrowthZone
from models.ml_model import calculate_growth_velocity_score, forecast_price_trend
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'postgresql://localhost/urban_growth')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

@app.route('/api/municipal-projects', methods=['GET'])
def get_municipal_projects():
    # In production, filter by bbox
    projects = MunicipalProject.query.all()
    return jsonify([{
        'id': p.id,
        'title': p.title,
        'type': p.project_type,
        'budget': p.budget,
        'status': p.status,
        'date': p.announced_date.isoformat() if p.announced_date else None
    } for p in projects])

@app.route('/api/growth-zones', methods=['GET'])
def get_growth_zones():
    try:
        zones = GrowthZone.query.order_by(GrowthZone.growth_velocity_score.desc()).all()
    except Exception as e:
        print(f"Database connection failed: {e}. Falling back to mock data.")
        zones = []

    # Comprehensive Mock Data for instant visualization if DB is offline or empty
    if not zones:
        mock_zones = [
            {
                'id': 1,
                'name': 'Hitech City Phase 2',
                'score': 92.5,
                'avg_price': 8500,
                'appreciation': 15.2,
                'coordinates': [78.3814, 17.4483],
                'forecast': [{'ds': '2024-05-01', 'yhat': 8600}, {'ds': '2024-06-01', 'yhat': 8750}]
            },
            {
                'id': 2,
                'name': 'Gachibowli Expansion',
                'score': 84.7,
                'avg_price': 7200,
                'appreciation': 12.8,
                'coordinates': [78.3489, 17.4401],
                'forecast': [{'ds': '2024-05-01', 'yhat': 7300}, {'ds': '2024-06-01', 'yhat': 7420}]
            },
            {
                'id': 3,
                'name': 'Kukatpally North',
                'score': 76.2,
                'avg_price': 6500,
                'appreciation': 9.5,
                'coordinates': [78.4011, 17.4948],
                'forecast': []
            },
             {
                'id': 4,
                'name': 'Financial District',
                'score': 88.9,
                'avg_price': 9800,
                'appreciation': 18.4,
                'coordinates': [78.3450, 17.4150],
                'forecast': []
            }
        ]
        return jsonify(mock_zones)
    
    return jsonify([{
        'id': z.id,
        'name': z.zone_name,
        'score': z.growth_velocity_score,
        'avg_price': z.avg_price_per_sqft,
        'appreciation': z.price_appreciation_rate,
        'coordinates': [78.38, 17.44] 
    } for z in zones])

@app.route('/api/forecast/<int:zone_id>', methods=['GET'])
def get_forecast(zone_id):
    months = request.args.get('months', 24, type=int)
    forecast_df = forecast_price_trend(zone_id, months)
    # Convert df to records
    return jsonify(forecast_df.to_dict(orient='records'))

if __name__ == '__main__':
    with app.app_context():
        # db.create_all() # Requires PostGIS installed
        pass
    app.run(debug=True, port=5001)
