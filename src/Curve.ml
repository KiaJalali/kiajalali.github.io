let pi = 3.141592653589793
(* A shape is a family of ellipses. Each sample gives its center,
   two radii and rotation, in the same 220-unit space as the static SVG. *)
let sample kind t phase =
  let c = cos t and s = sin t in
  let a = t *. 180. /. pi in
  match kind with
  | 1 ->
    let r = 54. +. 17. *. cos (5. *. t +. phase) in
    (r *. c, r *. s, 32., 15., a +. 25. *. sin (5. *. t -. phase))
  | 2 ->
    let u = 2. *. t +. phase in
    let x = 26. *. (s +. 2. *. sin u) in
    let y = 26. *. (c -. 2. *. cos u) in
    let radius = 17. +. 5. *. cos (3. *. t +. phase) in
    (x, y, radius, radius, a)
  | 3 ->
    let u = t +. phase in
    (43. *. cos u, 15. *. sin u, 34., 76., 26. *. sin t -. 32.)
  | 4 ->
    let u = 3. *. t +. phase in
    (18. *. c, 18. *. s, 81., 23. +. 12. *. sin u, a +. 21. *. cos u)
  | _ ->
    (* Sweep thin ellipses along a diagonal and twist their long axes. *)
    let u = t /. pi -. 1. in
    let bend = sin phase in
    (55. *. u, -40. *. u +. 15. *. bend *. cos t,
     52., 9., 45. +. (55. +. 42. *. bend) *. u +. 18. *. sin (2. *. phase))

let count = 48
let ellipse kind phase i =
  let steps = if kind = 0 then count - 1 else count in
  sample kind (float_of_int i *. 2. *. pi /. float_of_int steps) phase
