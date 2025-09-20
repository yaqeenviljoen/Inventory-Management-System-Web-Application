# https://www.w3schools.com/python/python_mongodb_query.asp
# https://www.w3schools.com/python/python_datetime.asp
import asyncio
import datetime
import pymongo
import logging
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger

logger = logging.getLogger(__name__)

# def refresh():
#     pass

async def dailyMonitor():
    try:
        clientDB = pymongo.MongoClient("mongodb://mongo:27017/")
        mydb = clientDB["babybargains"]
        items = mydb["items"]
        query = {"expiry": {"$exists": True}}
        allItems = items.find(query)
        z = datetime.datetime.now().strftime("%Y" +"/"+ "%m" +"/" +"%d")
        for i in allItems:
            expiry = i.get("expiry")
            if (expiry < z):
                print(expiry)
                items.update_one(
                    {"_id": i["_id"]},
                    {"$set": {"expired": True}}
                )
        logger.info("[BabyBargains-IMS] |   Daily expiry check completed")

    except Exception as e1:
        logger.error("[BabyBargains-IMS]   |   Expiry date error: %s" , e1)

async def main():
    scheduler = AsyncIOScheduler()
    scheduler.add_job(
        dailyMonitor,
        trigger= IntervalTrigger(minutes=2)
    )
    scheduler.start()
    logger.info("Scheduler started (5 min interavls)")
    await asyncio.Event().wait()

if __name__ == "__main__":
    asyncio.run(main())