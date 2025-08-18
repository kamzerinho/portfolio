"use client";
import { useState } from "react";
import {FloatingNav} from "@/components/ui/floating-navbar"
import { IconHome, IconBriefcase2, IconMail, IconBrandGithub } from "@tabler/icons-react";

export default function Form() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
  
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setSubmitted(false);
      const res = await fetch('/api/contact-gmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) setSubmitted(true);
    };
  
    return (
      <>

<FloatingNav
				navItems={[
					{name: "Home", link: "/", icon: <IconHome /> },
					{name: "Projects", link: "/projects", icon: <IconBriefcase2 />},
					{name: "Form", link: "/form", icon: <IconMail />},
                    {name: "Github", link: "https://github.com/kamzerinho", icon: <IconBrandGithub />},                 
				]}></FloatingNav>


        <div className="pt-[125px]">
          <div className=" container mx-auto text-center flex justify-center">
            <p className="text-3xl md:w-1/4">Contact Form </p></div>
        </div>
        <section className="text-white">
          <div className="grid items-center justify-center pt-[25px]">
           
  
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full min-w-[400px] px-5 py-2 border border-white rounded"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block mb-1">E-Mail</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full  px-5 py-2  border border-white rounded"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block mb-1">Phone number</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full  px-5 py-2  border border-white rounded"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block mb-1">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full  px-5 py-2  border border-white rounded"
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <button
                type="submit"
                className="bg-white text-black px-6 py-2 rounded hover:bg-stone-300 transition"
              >
                Send
              </button>
              {submitted && <p className="text-green-400 mt-4">Message sent!</p>}
            </form>
          </div>
        </section>
      </>
    );
  }