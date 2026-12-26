import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants';
import Icon from '../Icon';
import { getDisplayedValue } from './Select.helpers';

const StyledSelect = styled.select`
  background-color: ${COLORS.transparentGray15};
  border-radius: 8px;
  color: ${COLORS.gray700};
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1; /* Equivalent to 100% (16px) */
  letter-spacing: 0; /* 0% is not a valid unit in CSS */
  border: 0px;
  appearance: none;
  position: relative;
  padding: 12px 32px 12px 16px;
  &:hover{
    color: ${COLORS.black};
  }
`;

const StyledChevron = styled(Icon)`
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto;
  right: 10px;
  color: ${COLORS.gray700};
  pointer-events: none;
  &:hover {
    color: ${COLORS.black};
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  width: fit-content;
  &:hover ${StyledChevron},
  &:hover ${StyledSelect} {
    color: ${COLORS.black}
  }
`;


const Select = ({ label, value, onChange, children }) => {
  const displayedValue = getDisplayedValue(value, children);

  return (
    <SelectWrapper>
      <StyledChevron id="chevron-down" size={16} />
      <StyledSelect value={value} onChange={onChange}
      >
        {children}
      </StyledSelect>
    </SelectWrapper>
  );
};

export default Select;
