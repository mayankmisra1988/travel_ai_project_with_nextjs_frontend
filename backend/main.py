from fastapi import FastAPI
from backend.database import Base, engine
from backend.routes.user_routes import router as user_router
from backend.routes.trip_routes import router as trip_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="AI Travel Planner")

# Create tables
Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # for frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(user_router, tags=["Auth"])
app.include_router(trip_router, tags=["Trips"])
