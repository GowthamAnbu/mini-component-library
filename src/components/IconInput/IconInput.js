import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants';

import Icon from '../Icon';
import VisuallyHidden from '../VisuallyHidden';

const IconInputWrapper = styled.div`
  position: relative;
  width: var(--width);
`;

const StyledIcon = styled(Icon)`
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto;
  left: 10px;
  pointer-events: none;
  color: ${COLORS.gray700};
  ${IconInputWrapper}:hover & {
    color: ${COLORS.black}
  }
`;

const StyledInput = styled.input`
  padding-left: 36px;
  height: var(--height);
  border: none;
  border-bottom-width: var(--border);
  border-bottom-color: black;
  border-bottom-style: solid;
  color: ${COLORS.gray700};
  width: 100%;
  &::placeholder {
    color: ${COLORS.gray500}
  }
  ${IconInputWrapper}:hover & {
    color: ${COLORS.black}
  }
`;

const SIZES = {
  small: {
    '--height': '24px',
    '--border': '1px',
  },
  large: {
    '--height': '36px',
    '--border': '2px',
  }
};

const IconInput = ({
  label,
  icon,
  width = 250,
  size,
  placeholder,
}) => {
  const s = SIZES[size];
  const w = `${width}px` ?? 'auto';
  return <IconInputWrapper style={{...s, '--width': w}}>
    <VisuallyHidden>
    <label for="styledInput">{label}</label>
    </VisuallyHidden>
    <StyledIcon id={icon} size={16} ></StyledIcon>
    <StyledInput placeholder={placeholder} id='styledInput'></StyledInput>
  </IconInputWrapper>;
};

export default IconInput;
