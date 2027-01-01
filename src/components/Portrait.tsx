import { useId } from "react";

export default function Portrait() {
  const clipId = useId();
  // Temporary portrait from the Stitch design, clipped to isolate the person.
  // To use a transparent original photo, replace the SVG with:
  // <img src="/assets/portrait.webp" alt="M. Agil Asshofi" />
  return (
    <div className="person">
      <svg
        role="img"
        aria-label="M. Agil Asshofi in his university blazer, looking into the distance"
        viewBox="50 28 744 1020"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={clipId}>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M52 1048L53 1024 78 931 102 877 106 843 143 768 168 645 188 535 130 512 76 475 63 465 Q54 457 54 439 L54 285 Q53 269 78 256 Q104 231 150 221 L210 191 231 179 295 174 310 159 Q322 154 321 168 L320 176 366 178 377 177 390 181 425 181 406 173 401 155 385 151 376 150 378 141 375 119 Q373 104 391 104 L416 104 436 85 442 67 455 58 485 48 509 45 532 42 547 31 563 39 584 32 605 36 641 48 653 52 669 65 681 67 704 90 713 116 715 149 708 177 696 206 678 226 664 255 647 286 Q628 327 635 375 L648 395 653 392 676 439 704 468 Q765 502 781 524 Q790 533 790 557 L790 1048 Z
M155 367 Q164 359 173 325 L191 309 213 295 235 267 272 233 301 243 351 244 377 235 401 233 426 236 424 295 441 351 Q386 329 327 331 L299 365 256 365 246 378 205 375 187 365 Z
M374 212 L394 203 415 204 418 218 400 215 398 212 Z"
            />
          </clipPath>
        </defs>
        <image
          href="/assets/portrait-source.webp"
          width="2755"
          height="1755"
          x="-625"
          y="-500"
          clipPath={`url(#${clipId})`}
          preserveAspectRatio="none"
        />
      </svg>
    </div>
  );
}
