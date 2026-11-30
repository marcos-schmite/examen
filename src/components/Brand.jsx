import React from 'react';
import logo from '../assets/srv-logo.png';

// Isotipo + wordmark de WEARESRV. size: 'md' (cabecera) o 'sm' (pie y mazo).
export default function Brand({ size = 'md' }) {
  return (
    <span className={`brand brand--${size}`} aria-label="WEARESRV">
      <img className="brand__logo" src={logo} alt="" draggable={false} />
      <span className="brand__word" aria-hidden="true">
        WEARE<b>SRV</b>
      </span>
    </span>
  );
}
