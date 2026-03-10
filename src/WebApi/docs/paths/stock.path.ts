export const StockPaths = {
  "/stock": {
    get: {
      summary: "Get all Stock",
      tags: ["Stock"],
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
          description: "List of Stock",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Stock" }
              }
            }
          }
        }
      }
    },
    post: {
      summary: "Create Stock",
      tags: ["Stock"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/StockRequest" }
          }
        }
      },
      responses: {
        201: {
          description: "Stock created"
        }
      }
    }
  },

  "/stock/{id}": {
    get: {
      summary: "Get Stock by id",
      tags: ["Stock"],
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
          description: "Stock found",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Stock" }
            }
          }
        },
        404: {
          description: "Not found"
        }
      }
    },

    put: {
      summary: "Update Stock",
      tags: ["Stock"],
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
            schema: { $ref: "#/components/schemas/StockRequest" }
          }
        }
      },
      responses: {
        200: {
          description: "Stock updated"
        },
        404: {
          description: "Not found"
        }
      }
    },

    delete: {
      summary: "Delete Stock",
      tags: ["Stock"],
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
          description: "Stock deleted"
        },
        404: {
          description: "Not found"
        }
      }
    }
  }
};
