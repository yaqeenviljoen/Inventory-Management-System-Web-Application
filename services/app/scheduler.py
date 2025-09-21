# https://www.w3schools.com/python/python_mongodb_query.asp
# https://www.w3schools.com/python/python_datetime.asp
import asyncio
import pymongo
import logging
from datetime import datetime, timezone
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger

logger = logging.getLogger(__name__)

# check and mark expired goods as expired
async def dailyMonitor():
    try:
        clientDB = pymongo.MongoClient("mongodb://mongo:27017/")
        mydb = clientDB["babyBargainsDB"]
        items = mydb["items"]
        query = {"expiry": {"$exists": True}}
        allItems = items.find(query)
        z = datetime.now(timezone.utc)
        for i in allItems:
            expiryStr = i.get("expiry")
            expiry =  datetime.strptime(expiryStr, "%Y/%m/%d").replace(tzinfo=timezone.utc)
            if (expiry < z):
                items.update_one(
                    {"_id": i["_id"]},
                    {"$set": {"expired": True}}
                )
            else:
                items.update_one(
                    {"_id": i["_id"]},
                    {"$set": {"expired": False}}
                )
        logger.info("[BabyBargains-IMS] |   Daily expiry check completed")

    except Exception as e1:
        logger.error("[BabyBargains-IMS]   |   Expiry date error: %s" , e1)

# measures customer (or thief... haha) interest in each product line
async def interest():
    try:
        clientDB = pymongo.MongoClient("mongodb://mongo:27017/")
        mydb = clientDB["babyBargainsDB"]
        items = mydb["items"].find({})
        for item in items:
            time = datetime.strptime(item["dateIN"], "%Y/%m/%d")
            timeAware = time.replace(tzinfo=timezone.utc)
            itemAge = (datetime.now(timezone.utc) - timeAware).days
            
            if itemAge > 90:
                category = "stagnant"
            elif itemAge > 60:
                category = "slow"
            elif itemAge > 30:
                category = "normal"
            else:
                category = "bestseller"

            mydb["items"].update_one(
            {"_id": item["_id"]},
            {"$set": {"interest": category}}
        )
        
        logger.info("[BabyBargains-IMS] |   Monthly interest check completed")

    except Exception as e1:
        logger.error("[BabyBargains-IMS]   |   Interest calculation error: %s" , e1)


async def main():
    scheduler = AsyncIOScheduler()

    # expiry checker
    scheduler.add_job(
        dailyMonitor,
        trigger= IntervalTrigger(minutes=2)
    )

    # interest checker
    scheduler.add_job(
        interest,
        trigger= IntervalTrigger(minutes=2)
    )

    scheduler.start()
    logger.info("Scheduler started")
    await asyncio.Event().wait()

if __name__ == "__main__":
    asyncio.run(main())