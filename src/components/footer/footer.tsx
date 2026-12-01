import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full shrink-0 border-t border-border py-4 px-3 px-md-4">
      <div className="container-fluid">
        <div className="row align-items-center gy-3 text-center text-sm-start">
          <div className="col-12 col-sm-4 order-3 order-sm-1">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-0">
              © {year} {config.author}. All rights reserved.
            </p>
          </div>
          <div className="col-12 col-sm-4 order-1 order-sm-2 d-flex justify-content-center">
            <SocialMediaButtons />
          </div>
          <div className="col-12 col-sm-4 order-2 order-sm-3">
            <nav className="d-flex flex-wrap justify-content-center justify-content-sm-end gap-2 gap-sm-3 z-10">
              {footer.map((link, index) => {
                const { title, href } = link;
                return (
                  <Link
                    className="text-xs underline-offset-4 hover:underline"
                    href={href}
                    key={`l_${index}`}
                  >
                    <Button variant={"link"} className="px-2 py-1 h-auto">
                      {title}
                    </Button>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
