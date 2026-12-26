/* eslint-disable no-unused-vars */
import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants';
import VisuallyHidden from '../VisuallyHidden';

const SIZES = {
  small: {
    'height': '8px',
    '--border-radius': '4px',
    '--padding': '0px',
  },
  medium: {
    'height': '12px',
    '--border-radius': '4px',
    '--padding': '0px',
  },
  large: {
    'height': '24px',
    '--border-radius': '8px',
    '--padding': '4px',
  }
}

const ProgressBar = ({ value, size }) => {

  const normalizedValue = value > 100 ? 100 : value;

  const s = SIZES[size];

  const Pbar = styled.div`
    background-color: ${COLORS.transparentGray15};
    border-radius: var(--border-radius);
    padding: var(--padding);
    `;

    const InnerBar = styled.div`
    width: ${({value}) => `${value}%`};
    background-color: ${COLORS.primary};
    height: 100%;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border-top-right-radius: ${props => props.value <= 90 ? 0 : `${((props.value - 90) / 10) * 4}px`};
    border-bottom-right-radius: ${props => props.value <= 90 ? 0 : `${((props.value - 90) / 10) * 4}px`};
  `;

  return <>
    <Pbar style={s}>
      <InnerBar value={normalizedValue}>
        <VisuallyHidden>{value}</VisuallyHidden>
      </InnerBar>
    </Pbar>
  </>;
};

export default ProgressBar;
