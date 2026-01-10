import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React from "react";
import "./ProductCard.css";

const StudentCard = () => {
  // console.log(productData,"+++");
  return (
    
    <Card className="card">
      
      <CardContent>
        <Typography variant="subtitle1" component="div">
        
        </Typography>
        <Typography size="small" variant="body1" color="text.secondary">
         
        </Typography>
        <Typography variant="body2" color="text.secondary">
        <Rating name="read-only" readOnly />
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" fullWidth variant="contained" color="success" onClick={()=>handleAddToCart(productData._id)}><AddShoppingCartOutlined />ADD TO CART</Button>
      </CardActions>
    </Card>
   
  );
};

export default StudentCard;
