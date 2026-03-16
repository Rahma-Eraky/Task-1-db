const { MongoClient, ObjectId } = require("mongodb")
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)
const dbName = "task-db"

async function runTask() {
    try {
        await client.connect()
        console.log("Connected to database successfully!")

        const db = client.db(dbName)
        const users = db.collection("users")

        const user1 = await users.insertOne({
            name: "Ahmed",
            age: 25,
            city: "Cairo"
        })
        console.log("Inserted ID 1:", user1.insertedId)

        const user2 = await users.insertOne({
            name: "Sara",
            age: 30,
            city: "Alex"
        })
        console.log("Inserted ID 2:", user2.insertedId)

        const manyUsers = await users.insertMany([
            { name: "Mona", age: 27, city: "Giza" },
            { name: "Ali", age: 27, city: "Mansoura" },
            { name: "Omar", age: 27, city: "Tanta" },
            { name: "Hoda", age: 27, city: "Damietta" },
            { name: "Zain", age: 27, city: "Suez" },
            { name: "Nour", age: 22, city: "Cairo" },
            { name: "Laila", age: 24, city: "Alex" },
            { name: "Yassin", age: 28, city: "Aswan" },
            { name: "Hany", age: 35, city: "Luxor" },
            { name: "Mariam", age: 26, city: "Qena" }
        ])
        console.log("Inserted count:", manyUsers.insertedCount)

        const age27 = await users.find({ age: 27 }).toArray()
        console.log("Users with age 27:", age27)

        const limitedAge27 = await users.find({ age: 27 }).limit(3).toArray()
        console.log("First 3 users with age 27:", limitedAge27)

        const specificId = user1.insertedId
        const foundUser = await users.findOne({ _id: new ObjectId(specificId) })
        console.log("User data found:", foundUser)

        const count27 = await users.countDocuments({ age: 27 })
        console.log("Count of users with age 27:", count27)

        const updateOneResult = await users.updateOne(
            { _id: new ObjectId(user2.insertedId) },
            {
                $set: { name: "Sara Updated" },
                $inc: { age: 1 }
            }
        )
        console.log("Modified count (updateOne):", updateOneResult.modifiedCount)

        const updateManyResult = await users.updateMany(
            {},
            { $inc: { age: 5 } }
        )
        console.log("Modified count (updateMany):", updateManyResult.modifiedCount)

        const deleteOneResult = await users.deleteOne({ _id: new ObjectId(user1.insertedId) })
        console.log("Deleted count (deleteOne):", deleteOneResult.deletedCount)

        const deleteManyResult = await users.deleteMany({ age: 32 })
        console.log("Deleted count (deleteMany):", deleteManyResult.deletedCount)

    } catch (err) {
        console.log(err)
    }
}

runTask()