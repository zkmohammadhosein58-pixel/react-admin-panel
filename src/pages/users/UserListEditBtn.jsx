import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import "./UserListBtns.css";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Radio from "./radioBtns";
import CloseBtn from "../shared-components/CloseBtn";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";

function UserListEditBtn(props) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editUserData, setEditUserData] = useState({});
  function userEditBtnHandler() {
    setEditUserData(props.rows.row);
    handleShow();
  }

  return (
    <>
      <button
        className="button user-list-header-action-edit-btn"
        onClick={() => {
          userEditBtnHandler();
        }}
        // style={{
        //   color: colors.buttonText,
        // }}
      >
        <span className="user-list-header-action-edit-btn-text">EDIT</span>
        <EditOutlinedIcon style={{ fontSize: "medium" }}></EditOutlinedIcon>
      </button>

      <Modal
        backdrop="static"
        keyboard={false}
        show={show}
        onHide={handleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title className="me-sm-1">EDIT INFORMATION</Modal.Title>
          <EditOutlinedIcon
            style={{ color: "white", fontSize: "1.5rem" }}
          ></EditOutlinedIcon>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group
              className="mb-5"
              controlId="UserListEditBtnForm.ControlInput1"
            >
              <Form.Label className="mb-2">USERNAME:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Firstname Lastname"
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-5 "
              controlId="UserListEditBtnForm.ControlInput2"
            >
              <Form.Label className="mb-2">EMAIL:</Form.Label>
              <Form.Control
                type="email"
                placeholder="ABC@Gmail.com"
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-5 "
              controlId="UserListEditBtnForm.ControlInput2"
            >
              <Form.Label className="mb-2">STATUS:</Form.Label>
              <Radio></Radio>
            </Form.Group>
            <Form.Group
              className="mb-5 "
              controlId="UserListEditBtnForm.ControlInput2"
            >
              <Form.Label className="mb-2">TRANSACTION:</Form.Label>
              <Form.Control
                type="number"
                min={0}
                placeholder="1234"
                autoFocus
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <CloseBtn handleClose={handleClose} btnText={"CLOSE"}></CloseBtn>
          <Button
            className="align-content-md-center d-print-flex rounded-start-custom"
            variant="success"
            onClick={handleClose}
          >
            <DoneOutlinedIcon style={{ fontSize: "1.5rem" }}></DoneOutlinedIcon>
            <span className="user-list-header-action-edit-btn-save-changes-text ms-sm-1">
              Save Changes
            </span>
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default UserListEditBtn;
