import React from "react";
import boy from "public/boy.png";
import Image from "next/image";

function Profile() {
  return (
    <div className="h-[250px] w-[250px] mt-14 ml-14">
      <Image src={boy} alt="profile_image" width='500' height='500' />
    </div>
  );
}

export default Profile;
