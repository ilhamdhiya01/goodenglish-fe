import classNames from "classnames";
import React from "react";

/** Jendela, lampu, dan mesin kopi di belakang Gegi. */
export const GambarKedai = () => (
  <svg
    viewBox="0 0 640 520"
    preserveAspectRatio="xMaxYMax meet"
    aria-hidden="true"
  >
    <g transform="translate(56 0)">
      <path d="M262 520V236a164 164 0 0 1 328 0v284z" fill="#1c469f" />
      <path d="M276 520V238a150 150 0 0 1 300 0v282z" fill="#8db4ff" />
      <clipPath id="jendela-kedai">
        <path d="M276 520V238a150 150 0 0 1 300 0v282z" />
      </clipPath>
      <g clipPath="url(#jendela-kedai)">
        <circle cx="512" cy="196" r="46" fill="#fff3cf" />
        <path
          d="M270 330l40-30 40 30v-26l34-26 36 26v30l52-38 46 34v-18l60-40 40 30v250H270z"
          fill="#6a99f5"
        />
        <path
          d="M270 372h52v-22l44-30 44 30v22h60l40-30 44 30h70v160H270z"
          fill="#4c80e8"
        />
      </g>
      <path d="M426 88v432M276 262h300" stroke="#1c469f" strokeWidth="9" />
    </g>
    <g className="lampu b">
      <path d="M604-420V104" stroke="#121d45" strokeWidth="4" />
      <path d="M566 144a38 40 0 0 1 76 0z" fill="#ffc21a" />
      <path d="M566 144h76v7h-76z" fill="#e39f00" />
      <ellipse cx="604" cy="152" rx="20" ry="7" fill="#fff3cf" />
    </g>
    <g className="mesin" transform="translate(648 0)">
      <path d="M18 330h176v190H18z" fill="#fdfcf9" />
      <path d="M130 330h64v190h-64z" fill="#e2dccb" />
      <path d="M6 312q0-14 14-14h172q14 0 14 14v24H6z" fill="#121d45" />
      <path
        d="M34 298v-30h36v30zM80 298v-30h36v30zM126 298v-30h36v30z"
        fill="#fdfcf9"
      />
      <path
        d="M58 268h12v30H58zM104 268h12v30h-12zM150 268h12v30h-12z"
        fill="#d9d2bf"
      />
      <circle cx="50" cy="366" r="15" fill="#ffc21a" />
      <path
        d="M50 366l7-8"
        stroke="#1f1e1d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="92" cy="366" r="15" fill="#b5532f" />
      <circle cx="92" cy="366" r="6" fill="#fff" />
      <path d="M34 396h92v18H34z" fill="#121d45" />
      <path d="M60 414h40v14H60zM100 418h50v7h-50z" fill="#1f1e1d" />
      <path d="M34 496h100v24H34z" fill="#121d45" />
      <path d="M62 456h38v32q0 8-8 8H70q-8 0-8-8z" fill="#ffc21a" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <path className="uap" d="M70 448q-8-9 0-18" />
        <path className="uap" d="M82 444q-8-9 0-18" />
        <path className="uap" d="M94 448q-8-9 0-18" />
      </g>
    </g>
  </svg>
);

export const GambarGelas = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 66 84" aria-hidden="true">
    <path d="M4 18h58l-7 60q-1 6-7 6H18q-6 0-7-6z" fill="#fff" />
    <path d="M40 18h22l-7 60q-1 6-7 6h-8z" fill="#e6e0d0" />
    <path d="M8 40h50l-3 26H11z" fill="#b5532f" />
    <path d="M0 12q0-6 6-6h54q6 0 6 6v8H0z" fill="#121d45" />
    <path d="M40 6V-14l10-6" stroke="#ffc21a" strokeWidth="6" fill="none" />
  </svg>
);

/** Gelas kopi yang datang setelah pesanannya diterima. */
export const Gelas = ({ no, saji }: { no: 1 | 2; saji: boolean }) => (
  <GambarGelas className={classNames("gelas", `g${no}`, saji && "saji")} />
);
