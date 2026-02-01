const Todo = require('../models/Todo');

const todoController = {

getAll:(req,res)=>{
    try{
        const filter = req.query.filter  || 'all';
        const todos = Todo.findAll(filter);
        const stats = Todo.getStats();
        res.status(200).json({
            success:true,
            count:0,
            data:todos,
            meta:stats
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error fetching todos',
            error:error.message
        })
    }
},

getById:(req,res)=>{ 
    try{
        const todos = Todo.findById(filter);
        if(!todo){
            res.status(404).json({
                success:false,
                message : 'Todo not found'  
            });
        }
        res.status(200).json({
            success:true,
            data:todo,
    
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error fetching todo',
            error:error.message
        })
    }
},


create:(req,res)=>{ 
    try{

        const {text} = req.body;

         if(!text || text.trim() === ''){
            res.status(400).json({
                success:false,
                message : 'Todo not found'  
            });
        }

        const newTodo = Todo.create(text.trim());

        res.status(201).json({
            success:true,
            message:'Todo Created succes',
            data:newTodo
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error fetching todos',
            error:error.message
        })
    }
},


update:async(req,res)=>{ 
    try{
        const {text,completed} =req.body;
        const updates={};
        if (text!==undefined){
            if(text.trim()===''){
                return res.status(400).json({
                    success:false,
                    message:'Text cannot be empty'
                });
            }
            updates.text=text.trim();
        }
        if(completed!==undefined){
            updates.completed=Boolean(completed)
        }

       const todo = await Todo.findByAndUpdated(
        req.param.id,
        {$set:updates},
        {
            new:true,
            runValidators:true
        }
       )
       if(!todo){
        return res.status(404).json({
            success:false,
            message:'Todo not found'
        })
       }
        res.status(200).json({
           success:true,
            message:'Todo Updated Successfully',
            data:todo
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error fetching todos',
            error:error.message
        })
    }
},


toggle:async(req,res)=>{ 
    try{
        const todo = await Todo.findById(req.params.id); 
        if(!todo){
            return res.status(404).json({
                success:false,
                message:'Todo not found'
            })
        } 
        await todo.toggleCompleted();     
        res.status(200).json({
           success:true,
            message:'Todo toggled Successfully',
            data:todo
        })
    }catch(error){
        if(error.name === 'CastError'){
            res.status(500).json({
               success:false,
               message:'Invalid todo ID format',
               error:error.message
            })
        }
        res.status(500).json({
            success:false,
            message:'Error fetching todos',
            error:error.message
        })
    }
},


delete:async(req,res)=>{ 
    try{
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if(!todo){
            return res.status(404).json({
                success:false,
                message:'Todo not found'
            })
        } 
        await todo.toggleCompleted();     
        res.status(200).json({
           success:true,
            message:'Todo deleted Successfully',
            data:todo
        })
    }catch(error){
        if(error.name === 'CastError'){
            res.status(500).json({
               success:false,
               message:'Invalid todo ID format',
               error:error.message
            })
        }
        res.status(500).json({
            success:false,
            message:'Error fetching todos',
            error:error.message
        })
    }
},


clearCompleted:async(req,res)=>{
     try {
        const result = await Todo.clearCompleted();
        res.status(200).json({
            success:true,
            message:`${result.deletedCount} completed todo(s) cleared`,
            deletedCount:result.deletedCount
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error clearing completed todos',
            error:error.message
        })
    }
},


getStats:async(req,res)=>{ 
    try{
        const stats = await Todo.getStats();
        res.status(200).json({
            success:true,
            count:0,
            data:stats
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Error fetching stats',
            error:error.message
        })
    }}


}