export const BrandPaths = {
  "/brand": {
    get: {
      summary: "Get all Brand",
      tags: ["Brand"],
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
          description: "List of Brand",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Brand" }
              }
            }
          }
        }
      }
    },
    post: {
      summary: "Create Brand",
      tags: ["Brand"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/BrandRequest" }
          }
        }
      },
      responses: {
        201: {
          description: "Brand created"
        }
      }
    }
  },

  "/brand/{id}": {
    get: {
      summary: "Get Brand by id",
      tags: ["Brand"],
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
          description: "Brand found",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Brand" }
            }
          }
        },
        404: {
          description: "Not found"
        }
      }
    },

    put: {
      summary: "Update Brand",
      tags: ["Brand"],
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
            schema: { $ref: "#/components/schemas/BrandRequest" }
          }
        }
      },
      responses: {
        200: {
          description: "Brand updated"
        },
        404: {
          description: "Not found"
        }
      }
    },

    delete: {
      summary: "Delete Brand",
      tags: ["Brand"],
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
          description: "Brand deleted"
        },
        404: {
          description: "Not found"
        }
      }
    }
  }
};
