import { CircuitEffects } from "./circuit-effects";

export function CircuitBoard() {
  return (
    <CircuitEffects>
      <div className="pcb right">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 480 480"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <defs>
            <g id="via">
              <circle r="3" />
              <circle r=".7" stroke="none" fill="currentColor" />
            </g>
            <g id="pads" strokeWidth="3">
              <path d="M0 0h11M0 9h11M0 18h11" />
            </g>
          </defs>
          <g className="trace">
            <path d="M76 -5v49l31 31h98l28 28h102l49 49h105M86 -5v45l28 28h95l28 28h102l49 49h101M106 -5v37l22 22h89l28 28h102l49 49h93" />
            <path d="M142 -4v28l14 14h66l29 29h46M152 -4v24l11 11h64l29 29h51l23 -23M162 -4v20l8 8h62l29 29h33" />
            <use href="#via" x="297" y="67" />
            <use href="#via" x="330" y="37" />
            <use href="#via" x="294" y="53" />
          </g>
          <g className="trace">
            <path d="M349 -5v51l58 58h80M367 -5v43l52 52h68M385 -5v35l46 46h56" />
            <path d="M446 244h-47l-27-27v-30M446 235h-43l-20-20M446 226h-37l-16-16" />
            <use href="#pads" x="446" y="226" />
            <use href="#via" x="372" y="187" />
            <use href="#via" x="383" y="215" />
            <use href="#via" x="393" y="210" />
          </g>
          <g className="trace">
            <path d="M-4 113h186l40 40h56l45 45v65l51 51h111M-4 131h178l40 40h56l35 35v65l61 61h119M-4 140h174l40 40h56l30 30v65l66 66h123" />
          </g>
          <g className="trace">
            <path d="M235 127h78l43 43v56l36 36h54M245 120h72l46 46v56l31 31h52M332 224v-29l-53-53h-52l-39-39h-44" />
            <path strokeWidth="3" d="M446 253h11M446 262h11" />
            <use href="#via" x="235" y="127" />
            <use href="#via" x="245" y="120" />
            <use href="#via" x="144" y="103" />
            <use href="#via" x="332" y="224" />
          </g>
          <g className="trace">
            <path d="M487 185h-65l-14 14M487 194h-57l-14 14M487 203h-49l-14 14" />
            <use href="#via" x="408" y="199" />
            <use href="#via" x="416" y="208" />
            <use href="#via" x="424" y="217" />
          </g>
          <g className="trace">
            <path d="M487 357h-90l-46 46v80M487 375h-82l-36 36v72M487 393h-74l-26 26v64" />
            <path d="M221 202h33l25 25v59l60 60v23M211 211h39l20 20v59l60 60v29M201 220h45l15 15v59l60 60v35" />
            <use href="#via" x="221" y="202" />
            <use href="#via" x="211" y="211" />
            <use href="#via" x="201" y="220" />
            <use href="#via" x="339" y="369" />
            <use href="#via" x="330" y="379" />
            <use href="#via" x="321" y="389" />
            <path d="M446 271h-58l-41-41v-27M446 280h-63l-42-42M446 289h-70l-44-44" />
            <use href="#pads" x="446" y="271" />
            <use href="#via" x="332" y="245" />
            <use href="#via" x="341" y="238" />
            <use href="#via" x="347" y="203" />
          </g>
          <g className="trace">
            <path d="M406 -3V19L439 52H486M418 -3V14L446 42H486M449 -3V11L465 27H486" />
            <path d="M486 420H437L413 444V486M486 431H442L424 449V486" />
            <path d="M212 -3V5L230 23H270M260 -3V4L268 12H282" />
            <use href="#via" x="270" y="23" />
            <use href="#via" x="282" y="12" />
          </g>
          <g className="trace">
            <path d="M486 165H424L418 159M486 175H412L396 159" />
            <use href="#via" x="418" y="159" />
            <use href="#via" x="396" y="159" />
            <path d="M220 250L241 271V317L291 367V443M211 258L231 278V322L281 372V451" />
            <use href="#via" x="220" y="250" />
            <use href="#via" x="211" y="258" />
            <use href="#via" x="291" y="443" />
            <use href="#via" x="281" y="451" />
          </g>
        </svg>
      </div>
      <div className="pcb left">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 480 540"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <defs>
            <g id="lv">
              <circle r="3" />
              <circle r=".8" fill="currentColor" stroke="none" />
            </g>
            <path id="lp" d="M0 0v12" strokeWidth="3" />
          </defs>
          <g transform="translate(480 0) scale(-1 1)">
            <g className="trace">
              <path
                d="M-3 26H28L50 48V92L80 122V190L47 223H-3
     M-3 39H23L41 57V96L71 126V186L43 214H-3
     M-3 52H18L32 66V100L62 130V182L39 205H-3"
              />
              <path d="M161 379V342L206 297H278L319 256H419M172 384V346L211 307H282L323 266H426" />
              <use href="#lv" x="161" y="379" />
              <use href="#lv" x="172" y="384" />
              <use href="#lv" x="419" y="256" />
              <use href="#lv" x="426" y="266" />
            </g>
            <g className="trace">
              <path d="M-2 137H18L38 157M-2 150H15L28 163M-2 185H18L30 173" />
              <use href="#lv" x="38" y="157" />
              <use href="#lv" x="28" y="163" />
              <use href="#lv" x="30" y="173" />
              <path d="M116 39V76L147 107V170M128 39V71L159 102V157M140 39V66L171 97V144" />
              <use href="#lp" x="116" y="27" />
              <use href="#lp" x="128" y="27" />
              <use href="#lp" x="140" y="27" />
              <use href="#lv" x="147" y="170" />
              <use href="#lv" x="159" y="157" />
              <use href="#lv" x="171" y="144" />
            </g>
            <g className="trace">
              <path
                d="M-3 247H65L111 201V110L77 76V-4
     M-3 257H69L121 205V106L87 72V-4
     M-3 267H73L131 209V102L97 68V-4"
              />
              <path d="M282 370H236L207 399V542M292 381H240L218 403V542" />
              <use href="#lv" x="282" y="370" />
              <use href="#lv" x="292" y="381" />
            </g>
            <g className="trace">
              <path d="M-2 297H51L75 321V383L39 419H-2M-2 307H47L65 325V379L35 409H-2" />
              <path d="M152 39V62L181 91H216M164 39V57L187 80H229M176 39V52L193 69H242" />
              <use href="#lp" x="152" y="27" />
              <use href="#lp" x="164" y="27" />
              <use href="#lp" x="176" y="27" />
              <use href="#lv" x="216" y="91" />
              <use href="#lv" x="229" y="80" />
              <use href="#lv" x="242" y="69" />
            </g>
            <g className="trace">
              <path d="M-3 339H20L44 363M-3 350H16L35 369M-3 361H12L26 375" />
              <use href="#lv" x="44" y="363" />
              <use href="#lv" x="35" y="369" />
              <use href="#lv" x="26" y="375" />
              <path
                d="M91 321V290L188 193V127L203 112H265L305 72V-3
     M102 326V294L199 197V131L208 122H269L315 76V-3
     M113 331V298L210 201V141L219 132H273L325 80V-3"
              />
              <use href="#lv" x="91" y="321" />
              <use href="#lv" x="102" y="326" />
              <use href="#lv" x="113" y="331" />
            </g>
            <g className="trace">
              <path d="M-4 80H7L45 118V130M-4 93H6L35 122V130" />
              <use href="#lv" x="45" y="130" />
              <use href="#lv" x="35" y="130" />
              <path d="M-3 450H48L120 378V327M-3 461H53L131 383V335M-3 472H58L142 388V343" />
              <use href="#lv" x="120" y="327" />
              <use href="#lv" x="131" y="335" />
              <use href="#lv" x="142" y="343" />
            </g>
            <g className="trace">
              <path d="M-2 284H79L146 217V196M-2 290H85L156 219V190" />
              <use href="#lv" x="146" y="196" />
              <use href="#lv" x="156" y="190" />
              <path d="M205 -3V22L226 43H260L274 29M218 -3V17L234 33H254L264 23" />
              <use href="#lv" x="274" y="29" />
              <use href="#lv" x="264" y="23" />
            </g>
            <g className="trace">
              <path d="M-2 177H13L21 169M-2 118H10L20 128" />
              <use href="#lv" x="21" y="169" />
              <use href="#lv" x="20" y="128" />
              <path d="M145 317L246 216H291L338 169H451M134 312L240 206H287L334 159H438" />
              <use href="#lv" x="145" y="317" />
              <use href="#lv" x="134" y="312" />
            </g>
          </g>
        </svg>
      </div>
    </CircuitEffects>
  );
}
