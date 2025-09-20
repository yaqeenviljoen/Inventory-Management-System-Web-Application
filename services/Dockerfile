# adapted from: https://meghasharmaa704.medium.com/dockerfile-for-a-python-application-d88d6bf14a13

# Use an official Python runtime as a parent image
FROM python:3.10-slim

# Set the working directory in the container
WORKDIR /app

# Install any needed dependencies specified in requirements.txt
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the scheduler code
COPY app/ ./app/

# Run FastAPI with uvicorn
CMD ["python", "app/scheduler.py"]