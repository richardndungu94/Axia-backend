// test js intro  
console.log("hello, I'm Richard this my js project")



//Setting up xxpress 

const express= require("express");
const app = (express());
app.use (express.json());




//create student array 


const post = [
    {id:1,student:"Richard",course:"backend"},
    {id:2,student:"Ben",course:"frontend"},
    {id:3,student:"Victor",course:"Project management"},
    {id:4,student:"Collins",course:"Data analyst"},
]



//1. create get endpoint


app.get("/post",(req,res) => {
    return res.json(post)
});



//2. Get single post only

app.get("/post/:id",(req,res) => {
    const {id} = req.params;
    const singlePost = post.find((p) => p.id === Number(id));

    if (!singlePost) {
        return res.status(404).json({message: "Post not found" });
    }

    return res.json(singlePost);
});


//3. Add a post 

app.post("/post",(req,res) =>{
    const body = req.body;
    const newPost= {...body,id:post.length+1};
    post.push(newPost);
    return res.send("your post was created");
});


//4. Delete a post

app.delete("/post/:id",(req,res) => {
    const {id} =req.params;
    const theIndex =post.findIndex((p)=>p.id===Number(id));
    post.splice(theIndex,1);
    return res.send ("post deleted")
});

//5. Edit a post

app.put("/post/:id",(req,res) => {
    const {id} = req.params;
    const theIndex = post.findIndex((p)=> p.id===Number(id));
    const oldPost = post[theIndex]

    const newPost ={ ...oldPost,...req.body};
   
    post.splice(theIndex,1,newPost);
   
    return res.send({
       message: "post updated",
        post: newPost});
})

// craete port to listen to

app.listen((4000),() => {
    console.log("app is running now")
});