import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import Button from "react-bootstrap/Button";

const CloseBtn = (props) => {
  return (
    <>
      <Button
        variant="secondary"
        className="user-list-remove-btn-modal-footer-close-btn align-content-md-center d-print-flex rounded-start-custom user-list-remove-btn-text"
        onClick={props.handleClose}
      >
        <span className="fs-5 me-sm-1">{props.btnText}</span>
        <CancelOutlinedIcon style={{ fontSize: "1.3rem" }}></CancelOutlinedIcon>
      </Button>
    </>
  );
};

export default CloseBtn;
