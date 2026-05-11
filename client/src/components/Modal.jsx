function Modal({ mensaje, onConfirmar, onCancelar }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <p>{mensaje}</p>
        <div className="modal-actions">
          <button onClick={onConfirmar} className="btn-confirm">
            Confirmar
          </button>
          <button onClick={onCancelar} className="btn-cancel">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;