"use client";
import * as React from "react";
import { Slider, type SliderProps } from "../Slider/index.js";
export type RangeSliderProps = SliderProps;
/** Adjust two bounds with the shared keyboard and pointer slider. */
export const RangeSlider = React.forwardRef<HTMLSpanElement, RangeSliderProps>(
  function RangeSlider(
    {
      min = 0,
      max = 100,
      labels = ["Minimum", "Maximum"],
      defaultValue = [min, max],
      ...props
    },
    ref,
  ) {
    return (
      <Slider
        {...props}
        ref={ref}
        min={min}
        max={max}
        labels={labels}
        defaultValue={defaultValue}
      />
    );
  },
);
