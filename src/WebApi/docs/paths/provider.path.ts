export const ProviderPaths = {
  "/provider": {
    get: {
      summary: "Get all Provider",
      tags: ["Provider"],
      parameters: [
        {
          name: "page",
          in: "query",
          required: false,
          schema: {
            type: "integer",
            example: 1
          },
          description: "Page number"
        },
        {
          name: "pageSize",
          in: "query",
          required: false,
          schema: {
            type: "integer",
            example: 100
          },
          description: "Number of records per page"
        }
      ],
      responses: {
        200: {
          description: "List of Provider",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Provider" }
              }
            }
          }
        }
      }
    },
    post: {
      summary: "Create Provider",
      tags: ["Provider"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ProviderRequest" }
          }
        }
      },
      responses: {
        201: {
          description: "Provider created"
        }
      }
    }
  },

  "/provider/{id}": {
    get: {
      summary: "Get Provider by id",
      tags: ["Provider"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string" }
        }
      ],
      responses: {
        200: {
          description: "Provider found",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Provider" }
            }
          }
        },
        404: {
          description: "Not found"
        }
      }
    },

    put: {
      summary: "Update Provider",
      tags: ["Provider"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string" }
        }
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ProviderRequest" }
          }
        }
      },
      responses: {
        200: {
          description: "Provider updated"
        },
        404: {
          description: "Not found"
        }
      }
    },

    delete: {
      summary: "Delete Provider",
      tags: ["Provider"],
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string" }
        }
      ],
      responses: {
        204: {
          description: "Provider deleted"
        },
        404: {
          description: "Not found"
        }
      }
    }
  }
};
