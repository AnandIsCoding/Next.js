"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import React, { useActionState } from "react";
import {prisma} from '../../../lib/prisma'
import { redirect } from "next/navigation";
import { createSnippet } from "@/actions";

function page() {

  const required = () =>{
    return alert('Title and code is required')
  }

   const [formStateData, action] = useActionState(createSnippet, {message:''})


  return (
    <div>
      <div className="flex justify-between">
        <h1 className="font-semibold text-lg">Create Snippet</h1>
        <Link href="/">
          <Button className="bg-black text-white cursor-pointer">
            {" "}
            Back to Home
          </Button>
        </Link>
      </div>
      {/* form */}

      <form action={action} className="px-2 md:px-78 mt-18 py-4 ">
        <section className="mt-4">
          <Label>Title</Label>
          <Input
            type="text"
            name="title"
            id="title"
            placeholder="Enter Title"
            className="mt-2"
          />
        </section>

        <section>
          <Label className="mt-4">Code</Label>
          <Textarea
            name="code"
            id="code"
            className="mt-2"
            placeholder="Code goes here"
          />
        </section>
        {
          formStateData.message && <div className="text-red-600 bg-red-300 px-3 py-2 mt-4 font-semibold text-lg mt-y-2">{formStateData.message}</div>
        }
        <Button type='submit' className="bg-black text-white mt-8 cursor-pointer ">Create</Button>
      </form>
    </div>
  );
}

export default page;
