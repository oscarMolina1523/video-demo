export const BrandSchemas = {
  BrandRequest: {
    type: "object",
    required: [
      
        "name",
      
        "description",
      
        "image"
      
    ],
    properties: {
      
      name: { type: "string" },
      
      description: { type: "string" },
      
      image: { type: "string" },
      
    }
  },

  Brand: {
    type: "object",
    properties: {
      id: { type: "string" },
      
      name: { type: "string" },
      
      description: { type: "string" },
      
      image: { type: "string" },
      
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" }
    }
  }
};
