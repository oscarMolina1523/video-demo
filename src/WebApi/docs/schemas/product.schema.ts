export const ProductSchemas = {
  ProductRequest: {
    type: "object",
    required: [
      
        "name",
      
        "date",
      
        "description",
      
        "brandId"
      
    ],
    properties: {
      
      name: { type: "string" },
      
      date: { type: "string" },
      
      description: { type: "string" },
      
      brandId: { type: "string" },
      
    }
  },

  Product: {
    type: "object",
    properties: {
      id: { type: "string" },
      
      name: { type: "string" },
      
      date: { type: "string" },
      
      description: { type: "string" },
      
      brandId: { type: "string" },
      
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" }
    }
  }
};
