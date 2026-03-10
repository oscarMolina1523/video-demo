export const StockSchemas = {
  StockRequest: {
    type: "object",
    required: [
      
        "productId",
      
        "count",
      
        "date"
      
    ],
    properties: {
      
      productId: { type: "string" },
      
      count: { type: "number" },
      
      date: { type: "string" },
      
    }
  },

  Stock: {
    type: "object",
    properties: {
      id: { type: "string" },
      
      productId: { type: "string" },
      
      count: { type: "number" },
      
      date: { type: "string" },
      
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" }
    }
  }
};
