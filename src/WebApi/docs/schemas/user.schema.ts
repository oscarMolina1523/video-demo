export const UserSchemas = {
  UserRequest: {
    type: "object",
    required: [
      
        "username",
      
        "email",
      
        "password"
      
    ],
    properties: {
      
      username: { type: "string" },
      
      email: { type: "string" },
      
      password: { type: "string" },
      
    }
  },

  User: {
    type: "object",
    properties: {
      id: { type: "string" },
      
      username: { type: "string" },
      
      email: { type: "string" },
      
      password: { type: "string" },
      
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" }
    }
  }
};
