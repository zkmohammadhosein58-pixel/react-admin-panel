import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import "./UserListBtns.css";
import CloseBtn from "../shared-components/CloseBtn";

function UserRemoveBtn(props) {
  const [show, setShow] = useState(false);

  const [deleteUserData, setDeleteUserData] = useState({});

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  function userDeleteBtnHandler() {
    setDeleteUserData(props.rows.row);
    handleShow();
  }

  return (
    <>
      <button
        className="button user-list-header-action-remove-btn"
        onClick={() => {
          userDeleteBtnHandler();
        }}
      >
        <DeleteOutlinedIcon style={{ fontSize: "medium" }}></DeleteOutlinedIcon>
        <span className="user-list-header-action-remove-btn-text">REMOVE</span>
      </button>

      <Modal
        className="user-list-remove-btn-modal"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header
          className="user-list-remove-btn-modal-header p-xxl-3"
          closeButton
        >
          <Modal.Title className="user-list-remove-btn-modal-title align-content-md-center d-print-flex">
            <ErrorOutlineOutlinedIcon
              style={{ color: "rgba(180, 0, 0, 1)", fontSize: "1.7rem" }}
            ></ErrorOutlineOutlinedIcon>
            <span className=" text-white user-list-remove-btn-text ms-sm-1 fs-3 fw-bold">
              DELETE CONFIRMATION
            </span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="user-list-remove-btn-modal-body fs-5 text-white user-list-remove-btn-text p-xxl-3">
          ARE YOU SURE YOU WANT TO DELETE THIS USER ?
        </Modal.Body>
        <Modal.Footer className="user-list-remove-btn-modal-footer p-xxl-3">
          <CloseBtn handleClose={handleClose} btnText={"NO, CLOSE"}></CloseBtn>
          <Button
            className="user-list-remove-btn-modal-footer-remove-btn align-content-md-center d-print-flex rounded-end-custom"
            variant="danger"
          >
            <DeleteOutlinedIcon
              style={{ fontSize: "1.3rem" }}
            ></DeleteOutlinedIcon>
            <span className="fs-5 ms-sm-1">YES, DELETE</span>
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default UserRemoveBtn;
