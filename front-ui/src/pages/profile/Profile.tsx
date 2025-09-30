import type { UserType } from "@/library/types";
import { Col, Row, Tab, Tabs } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Orders } from "./Orders";
import { Reviews } from "./Reviews";
import { Edit } from "./Edit";
import { Password } from "./Password";
import { use } from "react";



export const Profile: React.FC = () => {

     const user: UserType = useSelector((state: any) => state.user.value);
     return <>
       <div className="col-xl-7 col-md-8 col-sm-10 mx-auto bg-white py-3 mb-3">
           <Row>
               <Col className="text-center">
               <h4>{user?.name}'s Profile</h4>
               </Col>
           </Row>
           <Row>
               <Col>
                  <Tabs
      defaultActiveKey="orders"
      id="uncontrolled-tab-example"
      className="mb-3"
    >
      <Tab eventKey="orders" title={<>
            <i className="fa-solid fa-booking-basket me-2"></i>Book
          </>}>
          <Orders/>
      </Tab>
      <Tab eventKey="reviews" title={<>
            <i className="fa-solid fa-booking-basket me-2"></i>Reviews
          </>}>
          <Reviews/>
      </Tab>
      <Tab eventKey="profile" title={<>
            <i className="fa-solid fa-booking-basket me-2"></i>Edit Profile
          </>}>
          <Edit user={user}/>
      </Tab>
      <Tab eventKey="password" title={<>
            <i className="fa-solid fa-booking-basket me-2"></i>Change Password
          </>}>
             <Password user={user}/>
      </Tab>
      
    </Tabs>
               </Col>
           </Row>
       </div>
     </>
}