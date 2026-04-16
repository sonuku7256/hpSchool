// import aboutus from "../assets/aboutus.png";
// import facultyimage from "../assets/Mrs 1.png";
// import principalimage from "../assets/Principal 1.png";
// import managerimage from "../assets/Manager 1.png";
export const About = () => {
  return (
    <>
      <div>
        <div className="flex place-content-center text-2xl  text-[#E84B23] underline">
          <h2 className="mt-10">About US</h2>
        </div>
        <div className="flex mb-25">
          <div className="w-500 ml-14">
            {/* <img src={aboutus} alt="Faculty image" /> */}
          </div>
          <div className="mr-30 mt-12">
            <div className="text-[#6B6B6D]">
              <p>
                hp School, Ahmedabad Belongs To The navjyoti Education Society,
                Gujatat, A Religious And Charitable Registered Body, Under The
                Registration Act Of Xxi 1860 And The Article 29 And 30 Of The
                Constitution Of India. It Is Under The Patronage Of The Catholic
                Bishop Of henny larze, Who Also Is Its President. hp school.
              </p>
            </div>
            <div className="bg-[#E84B23] hover:bg-blue-500 px-1 rounded-2xl mt-10 mr-90 text-white">
              <ul className="text-center display-4">
                <li>
                  <a href="#">Read More</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-red-500 faculty-member flex ">
          <div className="teacher-name">
            <div className="teacher-img">
              {/* <img src={facultyimage} alt="faculty_image" /> */}
            </div>
            <div className="teacher-name">
              <h3>Teacher</h3>
            </div>
            <div className="school-name">
              <p>hp school</p>
            </div>
            <div className="teacher-description">
              <p>
                My Dear Students, You are privileged to be a member of the big
                family hp School, Ahmedabad. While you should feel PROUD to be a
                student of this school, you should also contribute your share in
                making this Alma Mater of yours.
              </p>
            </div>
          </div>
          <div className="principal-name">
            <div className="principal-img">
              {/* <img src={principalimage} alt="faculty_image" /> */}
            </div>
            <div className="principal-name">
              <h3>Principal</h3>
            </div>
            <div className="school-name">
              <p>hp school</p>
            </div>
            <div className="teacher-description">
              <p>
                My Dear Students, You are privileged to be a member of the big
                family hp School, Ahmedabad. While you should feel PROUD to be a
                student of this school, you should also contribute your share in
                making this Alma Mater of yours, achieve more and more greatness
                and success. Your share in designing this institution plays a
                significant role both in the present and in the futurezz.
              </p>
            </div>
          </div>
          <div className="manager-name">
            <div className="manager-img">
              {/* <img src={managerimage} alt="manager_image" /> */}
            </div>
            <div className="manager-name">
              <h3>Manager</h3>
            </div>
            <div className="school-name">
              <p>hp school</p>
            </div>
            <div className="manager-description">
              <p>
                My Dear Students, You are privileged to be a member of the big
                family hp School, Ahmedabad. While you should feel PROUD to be a
                student of this school, you should also contribute your share in
                making this Alma Mater of yours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
