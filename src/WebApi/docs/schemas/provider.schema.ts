export const ProviderSchemas = {
  ProviderRequest: {
    type: "object",
    required: [
      
        "name",
      
        "address",
      
        "phone",
      
        "email"
      
    ],
    properties: {
      
      name: { type: "string" },
      
      address: { type: "string" },
      
      phone: { type: "number" },
      
      email: { type: "string" },
      
    }
  },

  Provider: {
    type: "object",
    properties: {
      id: { type: "string" },
      
      name: { type: "string" },
      
      address: { type: "string" },
      
      phone: { type: "number" },
      
      email: { type: "string" },
      
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" }
    }
  }
};
