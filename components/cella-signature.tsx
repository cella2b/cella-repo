// Each pen path is clipped to its own outline, so crossing a loop never
// exposes the return stroke early. Timings are in milliseconds.
const strokes = [
  {
    ink: "M174 99 C202 52 188 5 136 6 C73 7 4 92 4 175 C4 233 44 263 101 259 C132 256 164 238 179 231 Q185 228 195 221 L209 209 L194 181 C172 194 130 210 98 211 C70 212 61 199 61 175 C61 119 107 59 135 57 C144 56 145 62 136 77 C122 103 158 126 174 99Z",
    tip: "M155 87 C177 48 161 31 137 32 C88 33 33 106 33 175 C33 213 55 238 99 235 C135 233 179 210 214 188",
    weight: 62, duration: 465, delay: 100,
  },
  {
    ink: "M211 209 C243 191 263 167 262 144 C261 125 246 113 228 114 C192 115 155 162 161 203 C165 229 207 221 203 195 C199 176 215 148 226 148 C238 148 215 177 207 176 C202 175 204 166 211 158 L185 165 L195 181 C177 190 192 220 211 209Z",
    tip: "M202 196 C236 176 258 144 236 133 C211 121 176 164 182 199",
    weight: 48, duration: 187, delay: 550,
  },
  {
    ink: "M160.6 200 C166 251 231 270 300 209 C327 184 355 151 373 118 C381 102 358 90 349 105 C333 133 303 156 274 183 C259 198 240 206 224 207 C215 207 211 206 215 201 L203 195 C201 177 157 177 160.6 200Z",
    tip: "M182 199 C188 235 244 239 287 196 C315 168 343 144 361 112",
    weight: 48, duration: 200, delay: 720,
  },
  {
    ink: "M369 125 C396 78 410 21 374 21 C340 21 295 111 291 180 C289 203 328 204 329 182 C331 140 352 71 364 57 C373 45 365 80 345 112 C336 127 359 142 369 125Z",
    tip: "M357 119 C380 82 389 35 373 34 C350 33 313 117 310 181",
    weight: 43, duration: 238, delay: 902,
  },
  {
    ink: "M291 179 C288 217 306 241 337 241 C368 241 395 213 422 186 C449 159 460 139 474 112 C483 96 459 85 451 100 C440 120 413 145 396 161 C363 192 329 219 329 182 C330 156 292 154 291 179Z",
    tip: "M310 181 C308 208 319 220 338 220 C364 220 397 186 417 165 C437 144 451 127 462 107",
    weight: 46, duration: 205, delay: 1120,
  },
  {
    ink: "M469 121 C496 76 513 14 475 14 C442 14 396 112 392 178 C390 200 429 204 430 180 C432 136 454 70 465 53 C476 35 467 78 447 107 C438 122 460 137 469 121Z",
    tip: "M458 114 C480 79 492 27 475 27 C453 27 414 117 411 179",
    weight: 44, duration: 243, delay: 1309,
  },
  {
    ink: "M392 177 C390 216 407 238 439 238 C466 238 493 210 509 187 C518 174 496 155 486 165 C461 194 429 213 430 179 C431 155 394 153 392 177Z",
    tip: "M411 179 C410 205 421 217 439 217 C463 217 483 194 500 174",
    weight: 46, duration: 140, delay: 1533,
  },
  {
    ink: "M588 133 C580 117 559 108 543 110 C506 112 471 154 471 192 C471 218 485 235 507 235 C543 235 570 193 583 158 C590 139 560 125 552 146 C542 172 521 195 513 193 C504 189 522 147 542 147 Q552 146 557 155 C567 175 596 152 588 136Z",
    tip: "M573 147 C560 124 531 120 509 147 C484 177 486 214 508 214 C530 214 553 191 568 152",
    weight: 48, duration: 250, delay: 1685,
  },
  {
    ink: "M559 136 C544 173 535 234 588 234 C615 234 633 213 643 196 C653 178 632 166 619 179 C604 196 582 204 584 183 Q584 167 590 149 C597 127 565 115 559 136Z",
    tip: "M575 142 C564 169 555 217 591 214 C608 213 620 202 631 188",
    weight: 45, duration: 185, delay: 1916,
  },
]

export function CellaMark() {
  return (
    <svg viewBox="0 0 656 288" aria-hidden="true" focusable="false">
      <g transform="rotate(-3 325 144)" fill="currentColor">
        {strokes.map(({ ink }, i) => <path key={i} d={ink} />)}
      </g>
    </svg>
  )
}

export function CellaSignature() {
  return (
    <svg className="cella-signature" viewBox="0 0 656 288" role="img" aria-label="CELLA" focusable="false">
      <defs>
        {strokes.map(({ ink }, i) => (
          <clipPath key={i} id={`cella-ink-${i}`}><path d={ink} /></clipPath>
        ))}
      </defs>
      <g transform="rotate(-3 325 144)" fill="none" stroke="currentColor" strokeLinecap="round">
        {strokes.map(({ tip, weight, duration, delay }, i) => (
          <path
            key={i}
            clipPath={`url(#cella-ink-${i})`}
            d={tip}
            strokeWidth={weight}
            pathLength="1"
            style={{ animationDuration: `${duration}ms`, animationDelay: `${delay}ms` }}
          />
        ))}
      </g>
    </svg>
  )
}
