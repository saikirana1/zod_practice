import React from "react";
import { z } from "zod";

function ZodPractice() {
  const userSchema = z.object({
    name: z.string(),
    age: z.number().min(18),
  });
  const userData = {
    name: "sai kiran",
    age: 22,
  };

  const result = userSchema.safeParse(userData);
  //   console.log(result);
  if (result.success) {
    console.log(result.data);
  }
  return <div>ZodPractice</div>;
}

export default ZodPractice;
