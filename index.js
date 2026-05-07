
const express = require('express')
const app = express()
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PROT || 5000;


app.use(cors()); 
app.use(express.json())


const uri = `mongodb+srv://smpleUserCRUD:AmkqEzRKxZ8opU7c@bookmanegnebt.pdeq2bc.mongodb.net/?appName=bookmanegnebt`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
   
     // Get the database and collection on which to run the operation
    const db = client.db("simpleCrud");
    const userCollection = db.collection("users");

    app.get('/users', async(req,res) => {
        const cursor = userCollection.find();
        const result = await cursor.toArray();
        res.send(result)
    });

    app.get('/users/:id', async(req,res) =>{
         const id = (req.params.id);
        const query = {
          _id: new ObjectId(id)
        }
        const user = await userCollection.findOne(query)
        console.log('user id', id);
        res.send(user)
    })

 app.post('/users', async (req, res) => {
    try {
        const newUser = req.body;
        const result = await userCollection.insertOne(newUser);
        res.send(result); // এটি 'insertedId' রিটার্ন করবে
    } catch (error) {
        res.status(500).send({ message: "Error inserting user" });
    }   
});

app.patch('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const filter = {
            _id: new ObjectId(id),
        };
        const modifiedUser = req.body;

        const updatedDocument = {
            $set: {
                name: modifiedUser.name,
                email: modifiedUser.email,
                role: modifiedUser.role,
            }
        };
        const result = await userCollection.updateOne(filter, updatedDocument);
        res.send(result); 
    } catch (error) {
        console.error("Update Error:", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
});


  app.delete('/users/:id', async (req, res) => {
        const id = req.params.id;
        const query = {
            _id: new ObjectId(id)
        };
        const result = await userCollection.deleteOne(query);
        console.log('user delete id', id);
        res.send(result); 
    
});

    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);




app.get('/', (req,res) => {
    res.send("Hello Home Page Server")
}) 


app.listen(port, () => { 
    console.log(`Server is runnig ${port}`);
})


// 

// 



// mongodb+srv://smpleUserCRUD:AmkqEzRKxZ8opU7c@bookmanegnebt.pdeq2bc.mongodb.net/?appName=bookmanegnebt