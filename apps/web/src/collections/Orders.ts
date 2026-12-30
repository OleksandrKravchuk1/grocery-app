import type { CollectionConfig } from "payload";

export const Orders: CollectionConfig = {
  slug: "orders",
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: "userId",
      type: "text",
    },
    {
      name: "totalPrice",
      type: "number",
    },
    {
      name: "status",
      type: "text",
    },
    {
      name: "deliveryAddress",
      type: "text",
    },
    {
      name: "deliveryLat",
      type: "number",
    },
    {
      name: "deliveryLng",
      type: "number",
    },
  ],
};
