import express, { Router } from "express";
import {fetchData, fetchSingleData, updateData, createData, deleteData} from "../controllers/Api.js";

const apiRouter = Router();
apiRouter.use(express.json());

apiRouter.get("/", fetchData);         
apiRouter.get("/:id", fetchSingleData);
apiRouter.post("/", createData);        
apiRouter.put("/:id", updateData);    
apiRouter.delete("/:id", deleteData); 

export default apiRouter;
