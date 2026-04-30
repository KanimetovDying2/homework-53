interface ModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const Modal = ({ isOpen, onConfirm, onCancel }: ModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>DELETE THIS TASK?</h3>
        <p>ARE YOU SURE?</p>
        <div className="modal-buttons">
          <button onClick={onConfirm} className="confirm-btn">
            Yes
          </button>
          <button onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
