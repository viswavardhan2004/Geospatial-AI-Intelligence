from flask_sqlalchemy import SQLAlchemy
from geoalchemy2 import Geometry
from datetime import datetime

db = SQLAlchemy()

class MunicipalProject(db.Model):
    __tablename__ = 'municipal_projects'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(500))
    description = db.Column(db.Text)
    project_type = db.Column(db.String(100)) # 'metro', 'road', 'utility', 'zoning'
    budget = db.Column(db.BigInteger)
    location_name = db.Column(db.String(255))
    geom = db.Column(Geometry('POINT', srid=4326))
    announced_date = db.Column(db.Date)
    expected_completion = db.Column(db.Date)
    status = db.Column(db.String(50)) # 'announced', 'ongoing', 'completed'
    source_url = db.Column(db.Text)
    scraped_at = db.Column(db.DateTime, default=datetime.utcnow)

class RealEstateListing(db.Model):
    __tablename__ = 'real_estate_listings'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(500))
    price = db.Column(db.BigInteger)
    area_sqft = db.Column(db.Integer)
    price_per_sqft = db.Column(db.Integer)
    property_type = db.Column(db.String(50)) # 'apartment', 'villa', 'plot'
    status = db.Column(db.String(50)) # 'ready', 'under-construction'
    location_name = db.Column(db.String(255))
    geom = db.Column(Geometry('POINT', srid=4326))
    portal_source = db.Column(db.String(50)) # '99acres', 'magicbricks'
    posted_date = db.Column(db.Date)
    scraped_at = db.Column(db.DateTime, default=datetime.utcnow)

class GrowthZone(db.Model):
    __tablename__ = 'growth_zones'
    id = db.Column(db.Integer, primary_key=True)
    zone_name = db.Column(db.String(255))
    zone_geom = db.Column(Geometry('POLYGON', srid=4326))
    growth_velocity_score = db.Column(db.Float)
    listing_density = db.Column(db.Integer)
    avg_price_per_sqft = db.Column(db.Integer)
    municipal_project_count = db.Column(db.Integer)
    price_appreciation_rate = db.Column(db.Float)
    rental_yield = db.Column(db.Float)
    calculated_at = db.Column(db.DateTime, default=datetime.utcnow)
