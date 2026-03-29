package com.example.foodapp.model;

public class OrderItem {
    private Long id;
    private Long orderId;
    private Long foodId;
    private int quantity;
    private double price;

    public OrderItem() {}

    public OrderItem(Long id,Long orderId,Long foodId,int quantity,double price){
        this.id=id;
        this.orderId=orderId;
        this.foodId=foodId;
        this.quantity=quantity;
        this.price=price;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public Long getFoodId() {
        return foodId;
    }

    public void setFoodId(Long foodId) {
        this.foodId = foodId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
