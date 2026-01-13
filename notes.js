databases
    collections
         documents


//
Primary Key_>uniqueId example NRC id
//show collections;
//db.movies.find();
insert()
insertOne();
insertMany();
//projectin
update();
db.todo.find({
     _id: ObjectId('69664a70ab662771081e2621')
}
  );// 1 find
db.todo.updateOne({
    _id: ObjectId('69664a70ab662771081e2621')},
    [
         {$set: {title: "updated todo task 1"}},//pipeline
         {$unset: ["user"]}//delete field
    ]
);

db.todo.insertMany([
    {
        title:"task1",
        completed:false
    },
    {
        title:"task2",
        userId:1,
        completed:false
    },
    {
        title:"todo3",
        completed:true,
        user:"admin"
    },
    {
        title:"todo4",
        completed:true,
        user:"guest"
    }
]);


db.todos.insertOne({
    title:"task1",
    completed:false
});
//insertOne()
db.todos.insertOne({
    title:"task2",
    userId:1,
    completed:false
});

db.movies.insertOne([{
    title:"Titanic",
    year:2000,
    actors:[
        {
            name :"Leonardo Decaprio",
            gender:"male",
        },
        {
            name : "kate Winslect",
            gender :"female"
        }

    ]
}]);
//insertMany()
db.movies.insertMany([
    {
        title:"Forrest Gump",
        year:2015,
        actor:"Tom Hank"
    },
    {
        title:"Advanture III",
        year:2025,
        actor:"someone"
    }

]);
db.students.insertOne({
    name : "John Snow",
    age :23,
    majors:[
        {
            name : "Computer Science",
            subjects:"Data Mining"
        }
    ]
})

//
db.students.insertOne({
    name: "Aung Aung",
    age: 20,
    major: "CS"
})
//insertMany();
db.students.insertMany([
    { name: "Hla Hla", age: 21, major: "IT" },
    { name: "Ko Ko", age: 19, major: "SE" }
]);

// Projections
db.products.find().skip(1).limit(1);//skip 1 get 2
db.products.find(
   {},            // filter → all documents
   { is_active: 1 } // projection → only show `is_active`
)
db.products.insertMany(
[
    {
        "product_id": "SKU12345",
        "name": "Wireless Ergonomic Mouse",
        "category": "Electronics",
        "price": 29.99,
        "quantity_in_stock": 150,
        "is_active": true,
        "suppliers": [
            {
                "supplier_id": "SUPP001",
                "name": "Tech Distributors Inc."
            },
            {
                "supplier_id": "SUPP002",
                "name": "Global Peripherals"
            }
        ]
    },
    {
        "product_id": "SKU67890",
        "name": "Mechanical Keyboard (RGB)",
        "category": "Electronics",
        "price": 85.50,
        "quantity_in_stock": 75,
        "is_active": true,
        "suppliers": []
    },
    {
        "product_id": "SKU00101",
        "name": "Monitor Mount (Single Arm)",
        "category": "Accessories",
        "price": 45.00,
        "quantity_in_stock": 0,
        "is_active": false,
        "suppliers": [
            {
                "supplier_id": "SUPP003",
                "name": "Office Solutions Co."
            }]
    }
])