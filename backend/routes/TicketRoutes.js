const express=require('express');
const router=express.Router();
const Ticket=require('../model/ticket');

router.post('/',async(req,res)=>{
    try{
        const newTicket=new Ticket({
            title:req.body.title,
            description:req.body.description,
            priority:req.body.priority,
            createdby:req.body.createdby
        });
        const savedTicket=await newTicket.save();
        res.status(201).json(savedTicket);
    }catch(error){
   console.error(error);
   res.status(400).json({message:"failed to save", error: error.message});     
}
});

router.get('/',async(req,res)=>{
    try{
        const tickets=await Ticket.find();
        res.json(tickets);
    }
    catch(error) {
        res.status(500).json({message:"error in loading tickets"});
    }
});

router.patch('/:id', async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedTicket);
  } catch (error) {
    res.status(400).json({ message: "Error updating ticket", error: error.message });
  }
});

//router.patch()

router.delete('/:id',async(req,res)=>{
  try{
    await Ticket.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"});
  }catch(err)
  {
    res.json(400).json({error:err.message});

  }
  });

module.exports=router;
