import React from "react";
import x from '../assets/twitter.png'
import linkedin from '../assets/linkedin.png'
import facebook from '../assets//facebook.png'
import email from '../assets/email.png'

const Footer = () => {
  return (
    <div className="bg-black">
      <footer className=" footer sm:footer-horizontal bg-neutral text-neutral-content py-10 px-5 md:px-0 mt-8 max-w-7xl mx-auto">
        <nav>
          <h2 className="font-bold text-white text-2xl">CS ━━ Ticket System</h2>
          <p className="max-w-sm mx-auto">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </nav>
        <nav>
          <h2 className="font-bold text-white text-xl">Company</h2>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Our Mission</a>
          <a className="link link-hover">Contact Saled</a>
        </nav>
        <nav>
          <h2 className="font-bold text-white text-xl">Services</h2>
          <a className="link link-hover">Products & Services</a>
          <a className="link link-hover">Customar Stories</a>
          <a className="link link-hover">Download Apps</a>
        </nav>
        <nav>
          <h2 className="font-bold text-white text-xl">Information</h2>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">join Us</a>
        </nav>
        <nav className="">
          <h2 className="font-bold text-white text-xl">Social Links</h2>
          <a className="link link-hover flex items-center gap-1"><img src={x} alt="" /> @CS ━━ Ticket System</a>
          <a className="link link-hover flex items-center gap-1"><img src={linkedin} alt="" /> @CS ━━ Ticket System</a>
          <a className="link link-hover flex items-center gap-1"><img src={facebook} alt="" /> @CS ━━ Ticket System</a>
          <a className="link link-hover flex items-center gap-1"><img src={email} alt="" /> Support@cst.com</a>
        </nav>
      </footer>
      <p className="bg-black text-white text text-center pb-8">© 2025 CS - Ticket System. ALL rights reserved.</p>
    </div>
  );
};

export default Footer;
