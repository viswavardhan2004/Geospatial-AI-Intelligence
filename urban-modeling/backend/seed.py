from app import app, db
from models.database import MunicipalProject, RealEstateListing, GrowthZone
from datetime import datetime
import datetime as dt

def seed_data():
    with app.app_context():
        # Clear existing
        db.session.query(MunicipalProject).delete()
        db.session.query(RealEstateListing).delete()
        db.session.query(GrowthZone).delete()

        # Seed Municipal Projects
        p1 = MunicipalProject(
            title="Rohini Metro Extension",
            project_type="metro",
            budget=500000000,
            location_name="Rohini Sector 24",
            announced_date=dt.date(2024, 1, 15),
            status="announced"
        )
        
        # Note: Geometry needs ST_GeomFromText if doing direct SQL, 
        # but with GeoAlchemy2 it handles it if we pass a WKT string or similar.
        # For mock seeding without a real DB running, we might just skip the geom or use a placeholder.
        p1.geom = 'POINT(77.1132 28.7335)'
        
        db.session.add(p1)

        # Seed Growth Zones
        z1 = GrowthZone(
            zone_name="Rohini Sector 24",
            growth_velocity_score=82.5,
            avg_price_per_sqft=12500,
            price_appreciation_rate=12.4,
            calculated_at=datetime.utcnow()
        )
        z1.zone_geom = 'POLYGON((77.1 28.7, 77.2 28.7, 77.2 28.8, 77.1 28.8, 77.1 28.7))'
        
        db.session.add(z1)

        try:
            db.session.commit()
            print("Postgres seeding completed successfully (mock/placeholder geom used)")
        except Exception as e:
            db.session.rollback()
            print(f"Postgres seeding failed: {e}")

if __name__ == "__main__":
    seed_data()
