(() => {
  var Xp = Object.create;
  var Xr = Object.defineProperty;
  var Zp = Object.getOwnPropertyDescriptor;
  var Vp = Object.getOwnPropertyNames;
  var Kp = Object.getPrototypeOf,
    Jp = Object.prototype.hasOwnProperty;
  var Pe = (e, t) => () => (
    t || e((t = { exports: {} }).exports, t),
    t.exports
  );
  var Wp = (e, t, a, l) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let i of Vp(t))
        !Jp.call(e, i) &&
          i !== a &&
          Xr(e, i, {
            get: () => t[i],
            enumerable: !(l = Zp(t, i)) || l.enumerable,
          });
    return e;
  };
  var aa = (e, t, a) => (
    (a = e != null ? Xp(Kp(e)) : {}),
    Wp(
      t || !e || !e.__esModule
        ? Xr(a, "default", { value: e, enumerable: !0 })
        : a,
      e,
    )
  );
  var to = Pe((M) => {
    "use strict";
    var au = Symbol.for("react.transitional.element"),
      Fp = Symbol.for("react.portal"),
      $p = Symbol.for("react.fragment"),
      Pp = Symbol.for("react.strict_mode"),
      Ip = Symbol.for("react.profiler"),
      em = Symbol.for("react.consumer"),
      tm = Symbol.for("react.context"),
      am = Symbol.for("react.forward_ref"),
      lm = Symbol.for("react.suspense"),
      im = Symbol.for("react.memo"),
      Wr = Symbol.for("react.lazy"),
      nm = Symbol.for("react.activity"),
      Zr = Symbol.iterator;
    function um(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Zr && e[Zr]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var Fr = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      $r = Object.assign,
      Pr = {};
    function Ea(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = Pr),
        (this.updater = a || Fr));
    }
    Ea.prototype.isReactComponent = {};
    Ea.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    Ea.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Ir() {}
    Ir.prototype = Ea.prototype;
    function lu(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = Pr),
        (this.updater = a || Fr));
    }
    var iu = (lu.prototype = new Ir());
    iu.constructor = lu;
    $r(iu, Ea.prototype);
    iu.isPureReactComponent = !0;
    var Vr = Array.isArray;
    function tu() {}
    var X = { H: null, A: null, T: null, S: null },
      eo = Object.prototype.hasOwnProperty;
    function nu(e, t, a) {
      var l = a.ref;
      return {
        $$typeof: au,
        type: e,
        key: t,
        ref: l !== void 0 ? l : null,
        props: a,
      };
    }
    function cm(e, t) {
      return nu(e.type, t, e.props);
    }
    function uu(e) {
      return typeof e == "object" && e !== null && e.$$typeof === au;
    }
    function rm(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var Kr = /\/+/g;
    function eu(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? rm("" + e.key)
        : t.toString(36);
    }
    function om(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (
            (typeof e.status == "string"
              ? e.then(tu, tu)
              : ((e.status = "pending"),
                e.then(
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "fulfilled"), (e.value = t));
                  },
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "rejected"), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason;
          }
      }
      throw e;
    }
    function Aa(e, t, a, l, i) {
      var n = typeof e;
      (n === "undefined" || n === "boolean") && (e = null);
      var u = !1;
      if (e === null) u = !0;
      else
        switch (n) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case au:
              case Fp:
                u = !0;
                break;
              case Wr:
                return ((u = e._init), Aa(u(e._payload), t, a, l, i));
            }
        }
      if (u)
        return (
          (i = i(e)),
          (u = l === "" ? "." + eu(e, 0) : l),
          Vr(i)
            ? ((a = ""),
              u != null && (a = u.replace(Kr, "$&/") + "/"),
              Aa(i, t, a, "", function (d) {
                return d;
              }))
            : i != null &&
              (uu(i) &&
                (i = cm(
                  i,
                  a +
                    (i.key == null || (e && e.key === i.key)
                      ? ""
                      : ("" + i.key).replace(Kr, "$&/") + "/") +
                    u,
                )),
              t.push(i)),
          1
        );
      u = 0;
      var c = l === "" ? "." : l + ":";
      if (Vr(e))
        for (var r = 0; r < e.length; r++)
          ((l = e[r]), (n = c + eu(l, r)), (u += Aa(l, t, a, n, i)));
      else if (((r = um(e)), typeof r == "function"))
        for (e = r.call(e), r = 0; !(l = e.next()).done; )
          ((l = l.value), (n = c + eu(l, r++)), (u += Aa(l, t, a, n, i)));
      else if (n === "object") {
        if (typeof e.then == "function") return Aa(om(e), t, a, l, i);
        throw (
          (t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return u;
    }
    function zi(e, t, a) {
      if (e == null) return e;
      var l = [],
        i = 0;
      return (
        Aa(e, l, "", "", function (n) {
          return t.call(a, n, i++);
        }),
        l
      );
    }
    function sm(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = a));
            },
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = a));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var Jr =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      fm = {
        map: zi,
        forEach: function (e, t, a) {
          zi(
            e,
            function () {
              t.apply(this, arguments);
            },
            a,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            zi(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            zi(e, function (t) {
              return t;
            }) || []
          );
        },
        only: function (e) {
          if (!uu(e))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return e;
        },
      };
    M.Activity = nm;
    M.Children = fm;
    M.Component = Ea;
    M.Fragment = $p;
    M.Profiler = Ip;
    M.PureComponent = lu;
    M.StrictMode = Pp;
    M.Suspense = lm;
    M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X;
    M.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (e) {
        return X.H.useMemoCache(e);
      },
    };
    M.cache = function (e) {
      return function () {
        return e.apply(null, arguments);
      };
    };
    M.cacheSignal = function () {
      return null;
    };
    M.cloneElement = function (e, t, a) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + ".",
        );
      var l = $r({}, e.props),
        i = e.key;
      if (t != null)
        for (n in (t.key !== void 0 && (i = "" + t.key), t))
          !eo.call(t, n) ||
            n === "key" ||
            n === "__self" ||
            n === "__source" ||
            (n === "ref" && t.ref === void 0) ||
            (l[n] = t[n]);
      var n = arguments.length - 2;
      if (n === 1) l.children = a;
      else if (1 < n) {
        for (var u = Array(n), c = 0; c < n; c++) u[c] = arguments[c + 2];
        l.children = u;
      }
      return nu(e.type, i, l);
    };
    M.createContext = function (e) {
      return (
        (e = {
          $$typeof: tm,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (e.Provider = e),
        (e.Consumer = { $$typeof: em, _context: e }),
        e
      );
    };
    M.createElement = function (e, t, a) {
      var l,
        i = {},
        n = null;
      if (t != null)
        for (l in (t.key !== void 0 && (n = "" + t.key), t))
          eo.call(t, l) &&
            l !== "key" &&
            l !== "__self" &&
            l !== "__source" &&
            (i[l] = t[l]);
      var u = arguments.length - 2;
      if (u === 1) i.children = a;
      else if (1 < u) {
        for (var c = Array(u), r = 0; r < u; r++) c[r] = arguments[r + 2];
        i.children = c;
      }
      if (e && e.defaultProps)
        for (l in ((u = e.defaultProps), u)) i[l] === void 0 && (i[l] = u[l]);
      return nu(e, n, i);
    };
    M.createRef = function () {
      return { current: null };
    };
    M.forwardRef = function (e) {
      return { $$typeof: am, render: e };
    };
    M.isValidElement = uu;
    M.lazy = function (e) {
      return { $$typeof: Wr, _payload: { _status: -1, _result: e }, _init: sm };
    };
    M.memo = function (e, t) {
      return { $$typeof: im, type: e, compare: t === void 0 ? null : t };
    };
    M.startTransition = function (e) {
      var t = X.T,
        a = {};
      X.T = a;
      try {
        var l = e(),
          i = X.S;
        (i !== null && i(a, l),
          typeof l == "object" &&
            l !== null &&
            typeof l.then == "function" &&
            l.then(tu, Jr));
      } catch (n) {
        Jr(n);
      } finally {
        (t !== null && a.types !== null && (t.types = a.types), (X.T = t));
      }
    };
    M.unstable_useCacheRefresh = function () {
      return X.H.useCacheRefresh();
    };
    M.use = function (e) {
      return X.H.use(e);
    };
    M.useActionState = function (e, t, a) {
      return X.H.useActionState(e, t, a);
    };
    M.useCallback = function (e, t) {
      return X.H.useCallback(e, t);
    };
    M.useContext = function (e) {
      return X.H.useContext(e);
    };
    M.useDebugValue = function () {};
    M.useDeferredValue = function (e, t) {
      return X.H.useDeferredValue(e, t);
    };
    M.useEffect = function (e, t) {
      return X.H.useEffect(e, t);
    };
    M.useEffectEvent = function (e) {
      return X.H.useEffectEvent(e);
    };
    M.useId = function () {
      return X.H.useId();
    };
    M.useImperativeHandle = function (e, t, a) {
      return X.H.useImperativeHandle(e, t, a);
    };
    M.useInsertionEffect = function (e, t) {
      return X.H.useInsertionEffect(e, t);
    };
    M.useLayoutEffect = function (e, t) {
      return X.H.useLayoutEffect(e, t);
    };
    M.useMemo = function (e, t) {
      return X.H.useMemo(e, t);
    };
    M.useOptimistic = function (e, t) {
      return X.H.useOptimistic(e, t);
    };
    M.useReducer = function (e, t, a) {
      return X.H.useReducer(e, t, a);
    };
    M.useRef = function (e) {
      return X.H.useRef(e);
    };
    M.useState = function (e) {
      return X.H.useState(e);
    };
    M.useSyncExternalStore = function (e, t, a) {
      return X.H.useSyncExternalStore(e, t, a);
    };
    M.useTransition = function () {
      return X.H.useTransition();
    };
    M.version = "19.2.6";
  });
  var hl = Pe((Vh, ao) => {
    "use strict";
    ao.exports = to();
  });
  var po = Pe((W) => {
    "use strict";
    function su(e, t) {
      var a = e.length;
      e.push(t);
      e: for (; 0 < a; ) {
        var l = (a - 1) >>> 1,
          i = e[l];
        if (0 < xi(i, t)) ((e[l] = t), (e[a] = i), (a = l));
        else break e;
      }
    }
    function Ie(e) {
      return e.length === 0 ? null : e[0];
    }
    function ji(e) {
      if (e.length === 0) return null;
      var t = e[0],
        a = e.pop();
      if (a !== t) {
        e[0] = a;
        e: for (var l = 0, i = e.length, n = i >>> 1; l < n; ) {
          var u = 2 * (l + 1) - 1,
            c = e[u],
            r = u + 1,
            d = e[r];
          if (0 > xi(c, a))
            r < i && 0 > xi(d, c)
              ? ((e[l] = d), (e[r] = a), (l = r))
              : ((e[l] = c), (e[u] = a), (l = u));
          else if (r < i && 0 > xi(d, a)) ((e[l] = d), (e[r] = a), (l = r));
          else break e;
        }
      }
      return t;
    }
    function xi(e, t) {
      var a = e.sortIndex - t.sortIndex;
      return a !== 0 ? a : e.id - t.id;
    }
    W.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((lo = performance),
        (W.unstable_now = function () {
          return lo.now();
        }))
      : ((cu = Date),
        (io = cu.now()),
        (W.unstable_now = function () {
          return cu.now() - io;
        }));
    var lo,
      cu,
      io,
      ct = [],
      Tt = [],
      dm = 1,
      Re = null,
      ge = 3,
      fu = !1,
      yl = !1,
      bl = !1,
      du = !1,
      co = typeof setTimeout == "function" ? setTimeout : null,
      ro = typeof clearTimeout == "function" ? clearTimeout : null,
      no = typeof setImmediate < "u" ? setImmediate : null;
    function Si(e) {
      for (var t = Ie(Tt); t !== null; ) {
        if (t.callback === null) ji(Tt);
        else if (t.startTime <= e)
          (ji(Tt), (t.sortIndex = t.expirationTime), su(ct, t));
        else break;
        t = Ie(Tt);
      }
    }
    function pu(e) {
      if (((bl = !1), Si(e), !yl))
        if (Ie(ct) !== null) ((yl = !0), ka || ((ka = !0), wa()));
        else {
          var t = Ie(Tt);
          t !== null && mu(pu, t.startTime - e);
        }
    }
    var ka = !1,
      vl = -1,
      oo = 5,
      so = -1;
    function fo() {
      return du ? !0 : !(W.unstable_now() - so < oo);
    }
    function ru() {
      if (((du = !1), ka)) {
        var e = W.unstable_now();
        so = e;
        var t = !0;
        try {
          e: {
            ((yl = !1), bl && ((bl = !1), ro(vl), (vl = -1)), (fu = !0));
            var a = ge;
            try {
              t: {
                for (
                  Si(e), Re = Ie(ct);
                  Re !== null && !(Re.expirationTime > e && fo());

                ) {
                  var l = Re.callback;
                  if (typeof l == "function") {
                    ((Re.callback = null), (ge = Re.priorityLevel));
                    var i = l(Re.expirationTime <= e);
                    if (((e = W.unstable_now()), typeof i == "function")) {
                      ((Re.callback = i), Si(e), (t = !0));
                      break t;
                    }
                    (Re === Ie(ct) && ji(ct), Si(e));
                  } else ji(ct);
                  Re = Ie(ct);
                }
                if (Re !== null) t = !0;
                else {
                  var n = Ie(Tt);
                  (n !== null && mu(pu, n.startTime - e), (t = !1));
                }
              }
              break e;
            } finally {
              ((Re = null), (ge = a), (fu = !1));
            }
            t = void 0;
          }
        } finally {
          t ? wa() : (ka = !1);
        }
      }
    }
    var wa;
    typeof no == "function"
      ? (wa = function () {
          no(ru);
        })
      : typeof MessageChannel < "u"
        ? ((ou = new MessageChannel()),
          (uo = ou.port2),
          (ou.port1.onmessage = ru),
          (wa = function () {
            uo.postMessage(null);
          }))
        : (wa = function () {
            co(ru, 0);
          });
    var ou, uo;
    function mu(e, t) {
      vl = co(function () {
        e(W.unstable_now());
      }, t);
    }
    W.unstable_IdlePriority = 5;
    W.unstable_ImmediatePriority = 1;
    W.unstable_LowPriority = 4;
    W.unstable_NormalPriority = 3;
    W.unstable_Profiling = null;
    W.unstable_UserBlockingPriority = 2;
    W.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    W.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (oo = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    W.unstable_getCurrentPriorityLevel = function () {
      return ge;
    };
    W.unstable_next = function (e) {
      switch (ge) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = ge;
      }
      var a = ge;
      ge = t;
      try {
        return e();
      } finally {
        ge = a;
      }
    };
    W.unstable_requestPaint = function () {
      du = !0;
    };
    W.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var a = ge;
      ge = e;
      try {
        return t();
      } finally {
        ge = a;
      }
    };
    W.unstable_scheduleCallback = function (e, t, a) {
      var l = W.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? l + a : l))
          : (a = l),
        e)
      ) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 1073741823;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5e3;
      }
      return (
        (i = a + i),
        (e = {
          id: dm++,
          callback: t,
          priorityLevel: e,
          startTime: a,
          expirationTime: i,
          sortIndex: -1,
        }),
        a > l
          ? ((e.sortIndex = a),
            su(Tt, e),
            Ie(ct) === null &&
              e === Ie(Tt) &&
              (bl ? (ro(vl), (vl = -1)) : (bl = !0), mu(pu, a - l)))
          : ((e.sortIndex = i),
            su(ct, e),
            yl || fu || ((yl = !0), ka || ((ka = !0), wa()))),
        e
      );
    };
    W.unstable_shouldYield = fo;
    W.unstable_wrapCallback = function (e) {
      var t = ge;
      return function () {
        var a = ge;
        ge = t;
        try {
          return e.apply(this, arguments);
        } finally {
          ge = a;
        }
      };
    };
  });
  var go = Pe((Jh, mo) => {
    "use strict";
    mo.exports = po();
  });
  var yo = Pe((ye) => {
    "use strict";
    var pm = hl();
    function ho(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Mt() {}
    var he = {
        d: {
          f: Mt,
          r: function () {
            throw Error(ho(522));
          },
          D: Mt,
          C: Mt,
          L: Mt,
          m: Mt,
          X: Mt,
          S: Mt,
          M: Mt,
        },
        p: 0,
        findDOMNode: null,
      },
      mm = Symbol.for("react.portal");
    function gm(e, t, a) {
      var l =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: mm,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: t,
        implementation: a,
      };
    }
    var zl = pm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Ai(e, t) {
      if (e === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : "";
    }
    ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = he;
    ye.createPortal = function (e, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
        throw Error(ho(299));
      return gm(e, t, null, a);
    };
    ye.flushSync = function (e) {
      var t = zl.T,
        a = he.p;
      try {
        if (((zl.T = null), (he.p = 2), e)) return e();
      } finally {
        ((zl.T = t), (he.p = a), he.d.f());
      }
    };
    ye.preconnect = function (e, t) {
      typeof e == "string" &&
        (t
          ? ((t = t.crossOrigin),
            (t =
              typeof t == "string"
                ? t === "use-credentials"
                  ? t
                  : ""
                : void 0))
          : (t = null),
        he.d.C(e, t));
    };
    ye.prefetchDNS = function (e) {
      typeof e == "string" && he.d.D(e);
    };
    ye.preinit = function (e, t) {
      if (typeof e == "string" && t && typeof t.as == "string") {
        var a = t.as,
          l = Ai(a, t.crossOrigin),
          i = typeof t.integrity == "string" ? t.integrity : void 0,
          n = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        a === "style"
          ? he.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
              crossOrigin: l,
              integrity: i,
              fetchPriority: n,
            })
          : a === "script" &&
            he.d.X(e, {
              crossOrigin: l,
              integrity: i,
              fetchPriority: n,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
      }
    };
    ye.preinitModule = function (e, t) {
      if (typeof e == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var a = Ai(t.as, t.crossOrigin);
            he.d.M(e, {
              crossOrigin: a,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
          }
        } else t == null && he.d.M(e);
    };
    ye.preload = function (e, t) {
      if (
        typeof e == "string" &&
        typeof t == "object" &&
        t !== null &&
        typeof t.as == "string"
      ) {
        var a = t.as,
          l = Ai(a, t.crossOrigin);
        he.d.L(e, a, {
          crossOrigin: l,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority:
            typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy:
            typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet:
            typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0,
        });
      }
    };
    ye.preloadModule = function (e, t) {
      if (typeof e == "string")
        if (t) {
          var a = Ai(t.as, t.crossOrigin);
          he.d.m(e, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: a,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          });
        } else he.d.m(e);
    };
    ye.requestFormReset = function (e) {
      he.d.r(e);
    };
    ye.unstable_batchedUpdates = function (e, t) {
      return e(t);
    };
    ye.useFormState = function (e, t, a) {
      return zl.H.useFormState(e, t, a);
    };
    ye.useFormStatus = function () {
      return zl.H.useHostTransitionStatus();
    };
    ye.version = "19.2.6";
  });
  var zo = Pe((Fh, vo) => {
    "use strict";
    function bo() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bo);
        } catch (e) {
          console.error(e);
        }
    }
    (bo(), (vo.exports = yo()));
  });
  var _p = Pe((Fn) => {
    "use strict";
    var ue = go(),
      Vs = hl(),
      hm = zo();
    function z(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Ks(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function ui(e) {
      var t = e,
        a = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function Js(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function Ws(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function xo(e) {
      if (ui(e) !== e) throw Error(z(188));
    }
    function ym(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = ui(e)), t === null)) throw Error(z(188));
        return t !== e ? null : e;
      }
      for (var a = e, l = t; ; ) {
        var i = a.return;
        if (i === null) break;
        var n = i.alternate;
        if (n === null) {
          if (((l = i.return), l !== null)) {
            a = l;
            continue;
          }
          break;
        }
        if (i.child === n.child) {
          for (n = i.child; n; ) {
            if (n === a) return (xo(i), e);
            if (n === l) return (xo(i), t);
            n = n.sibling;
          }
          throw Error(z(188));
        }
        if (a.return !== l.return) ((a = i), (l = n));
        else {
          for (var u = !1, c = i.child; c; ) {
            if (c === a) {
              ((u = !0), (a = i), (l = n));
              break;
            }
            if (c === l) {
              ((u = !0), (l = i), (a = n));
              break;
            }
            c = c.sibling;
          }
          if (!u) {
            for (c = n.child; c; ) {
              if (c === a) {
                ((u = !0), (a = n), (l = i));
                break;
              }
              if (c === l) {
                ((u = !0), (l = n), (a = i));
                break;
              }
              c = c.sibling;
            }
            if (!u) throw Error(z(189));
          }
        }
        if (a.alternate !== l) throw Error(z(190));
      }
      if (a.tag !== 3) throw Error(z(188));
      return a.stateNode.current === a ? e : t;
    }
    function Fs(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = Fs(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var K = Object.assign,
      bm = Symbol.for("react.element"),
      Ei = Symbol.for("react.transitional.element"),
      Tl = Symbol.for("react.portal"),
      _a = Symbol.for("react.fragment"),
      $s = Symbol.for("react.strict_mode"),
      Ju = Symbol.for("react.profiler"),
      Ps = Symbol.for("react.consumer"),
      gt = Symbol.for("react.context"),
      Qc = Symbol.for("react.forward_ref"),
      Wu = Symbol.for("react.suspense"),
      Fu = Symbol.for("react.suspense_list"),
      Xc = Symbol.for("react.memo"),
      Ot = Symbol.for("react.lazy"),
      $u = Symbol.for("react.activity"),
      vm = Symbol.for("react.memo_cache_sentinel"),
      So = Symbol.iterator;
    function xl(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (So && e[So]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var zm = Symbol.for("react.client.reference");
    function Pu(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === zm ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case _a:
          return "Fragment";
        case Ju:
          return "Profiler";
        case $s:
          return "StrictMode";
        case Wu:
          return "Suspense";
        case Fu:
          return "SuspenseList";
        case $u:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Tl:
            return "Portal";
          case gt:
            return e.displayName || "Context";
          case Ps:
            return (e._context.displayName || "Context") + ".Consumer";
          case Qc:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Xc:
            return (
              (t = e.displayName || null),
              t !== null ? t : Pu(e.type) || "Memo"
            );
          case Ot:
            ((t = e._payload), (e = e._init));
            try {
              return Pu(e(t));
            } catch {}
        }
      return null;
    }
    var Ml = Array.isArray,
      k = Vs.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      q = hm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ra = { pending: !1, data: null, method: null, action: null },
      Iu = [],
      Ua = -1;
    function it(e) {
      return { current: e };
    }
    function oe(e) {
      0 > Ua || ((e.current = Iu[Ua]), (Iu[Ua] = null), Ua--);
    }
    function Q(e, t) {
      (Ua++, (Iu[Ua] = e.current), (e.current = t));
    }
    var lt = it(null),
      Vl = it(null),
      Yt = it(null),
      nn = it(null);
    function un(e, t) {
      switch ((Q(Yt, t), Q(Vl, e), Q(lt, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Ms(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = Ms(t)), (e = vp(t, e)));
          else
            switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (oe(lt), Q(lt, e));
    }
    function Pa() {
      (oe(lt), oe(Vl), oe(Yt));
    }
    function ec(e) {
      e.memoizedState !== null && Q(nn, e);
      var t = lt.current,
        a = vp(t, e.type);
      t !== a && (Q(Vl, e), Q(lt, a));
    }
    function cn(e) {
      (Vl.current === e && (oe(lt), oe(Vl)),
        nn.current === e && (oe(nn), (li._currentValue = ra)));
    }
    var gu, jo;
    function ia(e) {
      if (gu === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          ((gu = (t && t[1]) || ""),
            (jo =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        gu +
        e +
        jo
      );
    }
    var hu = !1;
    function yu(e, t) {
      if (!e || hu) return "";
      hu = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var b = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(b.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(b, []);
                  } catch (g) {
                    var m = g;
                  }
                  Reflect.construct(e, [], b);
                } else {
                  try {
                    b.call();
                  } catch (g) {
                    m = g;
                  }
                  e.call(b.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (g) {
                  m = g;
                }
                (b = e()) &&
                  typeof b.catch == "function" &&
                  b.catch(function () {});
              }
            } catch (g) {
              if (g && m && typeof g.stack == "string")
                return [g.stack, m.stack];
            }
            return [null, null];
          },
        };
        l.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var i = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name",
        );
        i &&
          i.configurable &&
          Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var n = l.DetermineComponentFrameRoot(),
          u = n[0],
          c = n[1];
        if (u && c) {
          var r = u.split(`
`),
            d = c.split(`
`);
          for (
            i = l = 0;
            l < r.length && !r[l].includes("DetermineComponentFrameRoot");

          )
            l++;
          for (
            ;
            i < d.length && !d[i].includes("DetermineComponentFrameRoot");

          )
            i++;
          if (l === r.length || i === d.length)
            for (
              l = r.length - 1, i = d.length - 1;
              1 <= l && 0 <= i && r[l] !== d[i];

            )
              i--;
          for (; 1 <= l && 0 <= i; l--, i--)
            if (r[l] !== d[i]) {
              if (l !== 1 || i !== 1)
                do
                  if ((l--, i--, 0 > i || r[l] !== d[i])) {
                    var h =
                      `
` + r[l].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        h.includes("<anonymous>") &&
                        (h = h.replace("<anonymous>", e.displayName)),
                      h
                    );
                  }
                while (1 <= l && 0 <= i);
              break;
            }
        }
      } finally {
        ((hu = !1), (Error.prepareStackTrace = a));
      }
      return (a = e ? e.displayName || e.name : "") ? ia(a) : "";
    }
    function xm(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return ia(e.type);
        case 16:
          return ia("Lazy");
        case 13:
          return e.child !== t && t !== null
            ? ia("Suspense Fallback")
            : ia("Suspense");
        case 19:
          return ia("SuspenseList");
        case 0:
        case 15:
          return yu(e.type, !1);
        case 11:
          return yu(e.type.render, !1);
        case 1:
          return yu(e.type, !0);
        case 31:
          return ia("Activity");
        default:
          return "";
      }
    }
    function Ao(e) {
      try {
        var t = "",
          a = null;
        do ((t += xm(e, a)), (a = e), (e = e.return));
        while (e);
        return t;
      } catch (l) {
        return (
          `
Error generating stack: ` +
          l.message +
          `
` +
          l.stack
        );
      }
    }
    var tc = Object.prototype.hasOwnProperty,
      Zc = ue.unstable_scheduleCallback,
      bu = ue.unstable_cancelCallback,
      Sm = ue.unstable_shouldYield,
      jm = ue.unstable_requestPaint,
      Ne = ue.unstable_now,
      Am = ue.unstable_getCurrentPriorityLevel,
      Is = ue.unstable_ImmediatePriority,
      ef = ue.unstable_UserBlockingPriority,
      rn = ue.unstable_NormalPriority,
      Em = ue.unstable_LowPriority,
      tf = ue.unstable_IdlePriority,
      wm = ue.log,
      km = ue.unstable_setDisableYieldValue,
      ci = null,
      _e = null;
    function Ht(e) {
      if (
        (typeof wm == "function" && km(e),
        _e && typeof _e.setStrictMode == "function")
      )
        try {
          _e.setStrictMode(ci, e);
        } catch {}
    }
    var Ue = Math.clz32 ? Math.clz32 : Om,
      Tm = Math.log,
      Mm = Math.LN2;
    function Om(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Tm(e) / Mm) | 0)) | 0);
    }
    var wi = 256,
      ki = 262144,
      Ti = 4194304;
    function na(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Un(e, t, a) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var i = 0,
        n = e.suspendedLanes,
        u = e.pingedLanes;
      e = e.warmLanes;
      var c = l & 134217727;
      return (
        c !== 0
          ? ((l = c & ~n),
            l !== 0
              ? (i = na(l))
              : ((u &= c),
                u !== 0
                  ? (i = na(u))
                  : a || ((a = c & ~e), a !== 0 && (i = na(a)))))
          : ((c = l & ~n),
            c !== 0
              ? (i = na(c))
              : u !== 0
                ? (i = na(u))
                : a || ((a = l & ~e), a !== 0 && (i = na(a)))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & n) === 0 &&
              ((n = i & -i),
              (a = t & -t),
              n >= a || (n === 32 && (a & 4194048) !== 0))
            ? t
            : i
      );
    }
    function ri(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function Dm(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function af() {
      var e = Ti;
      return ((Ti <<= 1), (Ti & 62914560) === 0 && (Ti = 4194304), e);
    }
    function vu(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function oi(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function Nm(e, t, a, l, i, n) {
      var u = e.pendingLanes;
      ((e.pendingLanes = a),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= a),
        (e.entangledLanes &= a),
        (e.errorRecoveryDisabledLanes &= a),
        (e.shellSuspendCounter = 0));
      var c = e.entanglements,
        r = e.expirationTimes,
        d = e.hiddenUpdates;
      for (a = u & ~a; 0 < a; ) {
        var h = 31 - Ue(a),
          b = 1 << h;
        ((c[h] = 0), (r[h] = -1));
        var m = d[h];
        if (m !== null)
          for (d[h] = null, h = 0; h < m.length; h++) {
            var g = m[h];
            g !== null && (g.lane &= -536870913);
          }
        a &= ~b;
      }
      (l !== 0 && lf(e, l, 0),
        n !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= n & ~(u & ~t)));
    }
    function lf(e, t, a) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var l = 31 - Ue(t);
      ((e.entangledLanes |= t),
        (e.entanglements[l] = e.entanglements[l] | 1073741824 | (a & 261930)));
    }
    function nf(e, t) {
      var a = (e.entangledLanes |= t);
      for (e = e.entanglements; a; ) {
        var l = 31 - Ue(a),
          i = 1 << l;
        ((i & t) | (e[l] & t) && (e[l] |= t), (a &= ~i));
      }
    }
    function uf(e, t) {
      var a = t & -t;
      return (
        (a = (a & 42) !== 0 ? 1 : Vc(a)),
        (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
      );
    }
    function Vc(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Kc(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function cf() {
      var e = q.p;
      return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Op(e.type));
    }
    function Eo(e, t) {
      var a = q.p;
      try {
        return ((q.p = e), t());
      } finally {
        q.p = a;
      }
    }
    var ea = Math.random().toString(36).slice(2),
      fe = "__reactFiber$" + ea,
      Ee = "__reactProps$" + ea,
      ol = "__reactContainer$" + ea,
      ac = "__reactEvents$" + ea,
      _m = "__reactListeners$" + ea,
      Um = "__reactHandles$" + ea,
      wo = "__reactResources$" + ea,
      si = "__reactMarker$" + ea;
    function Jc(e) {
      (delete e[fe], delete e[Ee], delete e[ac], delete e[_m], delete e[Um]);
    }
    function Ca(e) {
      var t = e[fe];
      if (t) return t;
      for (var a = e.parentNode; a; ) {
        if ((t = a[ol] || a[fe])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (e = Us(e); e !== null; ) {
              if ((a = e[fe])) return a;
              e = Us(e);
            }
          return t;
        }
        ((e = a), (a = e.parentNode));
      }
      return null;
    }
    function sl(e) {
      if ((e = e[fe] || e[ol])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Ol(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(z(33));
    }
    function Za(e) {
      var t = e[wo];
      return (
        t ||
          (t = e[wo] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function re(e) {
      e[si] = !0;
    }
    var rf = new Set(),
      of = {};
    function ba(e, t) {
      (Ia(e, t), Ia(e + "Capture", t));
    }
    function Ia(e, t) {
      for (of[e] = t, e = 0; e < t.length; e++) rf.add(t[e]);
    }
    var Cm = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      ko = {},
      To = {};
    function Hm(e) {
      return tc.call(To, e)
        ? !0
        : tc.call(ko, e)
          ? !1
          : Cm.test(e)
            ? (To[e] = !0)
            : ((ko[e] = !0), !1);
    }
    function Qi(e, t, a) {
      if (Hm(t))
        if (a === null) e.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var l = t.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, "" + a);
        }
    }
    function Mi(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, "" + a);
      }
    }
    function rt(e, t, a, l) {
      if (l === null) e.removeAttribute(a);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttributeNS(t, a, "" + l);
      }
    }
    function Be(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function sf(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function qm(e, t, a) {
      var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        typeof l < "u" &&
        typeof l.get == "function" &&
        typeof l.set == "function"
      ) {
        var i = l.get,
          n = l.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (u) {
              ((a = "" + u), n.call(this, u));
            },
          }),
          Object.defineProperty(e, t, { enumerable: l.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (u) {
              a = "" + u;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function lc(e) {
      if (!e._valueTracker) {
        var t = sf(e) ? "checked" : "value";
        e._valueTracker = qm(e, t, "" + e[t]);
      }
    }
    function ff(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        l = "";
      return (
        e && (l = sf(e) ? (e.checked ? "true" : "false") : e.value),
        (e = l),
        e !== a ? (t.setValue(e), !0) : !1
      );
    }
    function on(e) {
      if (
        ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Rm = /[\n"\\]/g;
    function Qe(e) {
      return e.replace(Rm, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function ic(e, t, a, l, i, n, u, c) {
      ((e.name = ""),
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean"
          ? (e.type = u)
          : e.removeAttribute("type"),
        t != null
          ? u === "number"
            ? ((t === 0 && e.value === "") || e.value != t) &&
              (e.value = "" + Be(t))
            : e.value !== "" + Be(t) && (e.value = "" + Be(t))
          : (u !== "submit" && u !== "reset") || e.removeAttribute("value"),
        t != null
          ? nc(e, u, Be(t))
          : a != null
            ? nc(e, u, Be(a))
            : l != null && e.removeAttribute("value"),
        i == null && n != null && (e.defaultChecked = !!n),
        i != null &&
          (e.checked = i && typeof i != "function" && typeof i != "symbol"),
        c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean"
          ? (e.name = "" + Be(c))
          : e.removeAttribute("name"));
    }
    function df(e, t, a, l, i, n, u, c) {
      if (
        (n != null &&
          typeof n != "function" &&
          typeof n != "symbol" &&
          typeof n != "boolean" &&
          (e.type = n),
        t != null || a != null)
      ) {
        if (!((n !== "submit" && n !== "reset") || t != null)) {
          lc(e);
          return;
        }
        ((a = a != null ? "" + Be(a) : ""),
          (t = t != null ? "" + Be(t) : a),
          c || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((l = l ?? i),
        (l = typeof l != "function" && typeof l != "symbol" && !!l),
        (e.checked = c ? e.checked : !!l),
        (e.defaultChecked = !!l),
        u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (e.name = u),
        lc(e));
    }
    function nc(e, t, a) {
      (t === "number" && on(e.ownerDocument) === e) ||
        e.defaultValue === "" + a ||
        (e.defaultValue = "" + a);
    }
    function Va(e, t, a, l) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < a.length; i++) t["$" + a[i]] = !0;
        for (a = 0; a < e.length; a++)
          ((i = t.hasOwnProperty("$" + e[a].value)),
            e[a].selected !== i && (e[a].selected = i),
            i && l && (e[a].defaultSelected = !0));
      } else {
        for (a = "" + Be(a), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === a) {
            ((e[i].selected = !0), l && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function pf(e, t, a) {
      if (
        t != null &&
        ((t = "" + Be(t)), t !== e.value && (e.value = t), a == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + Be(a) : "";
    }
    function mf(e, t, a, l) {
      if (t == null) {
        if (l != null) {
          if (a != null) throw Error(z(92));
          if (Ml(l)) {
            if (1 < l.length) throw Error(z(93));
            l = l[0];
          }
          a = l;
        }
        (a == null && (a = ""), (t = a));
      }
      ((a = Be(t)),
        (e.defaultValue = a),
        (l = e.textContent),
        l === a && l !== "" && l !== null && (e.value = l),
        lc(e));
    }
    function el(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Lm = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Mo(e, t, a) {
      var l = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? l
          ? e.setProperty(t, "")
          : t === "float"
            ? (e.cssFloat = "")
            : (e[t] = "")
        : l
          ? e.setProperty(t, a)
          : typeof a != "number" || a === 0 || Lm.has(t)
            ? t === "float"
              ? (e.cssFloat = a)
              : (e[t] = ("" + a).trim())
            : (e[t] = a + "px");
    }
    function gf(e, t, a) {
      if (t != null && typeof t != "object") throw Error(z(62));
      if (((e = e.style), a != null)) {
        for (var l in a)
          !a.hasOwnProperty(l) ||
            (t != null && t.hasOwnProperty(l)) ||
            (l.indexOf("--") === 0
              ? e.setProperty(l, "")
              : l === "float"
                ? (e.cssFloat = "")
                : (e[l] = ""));
        for (var i in t)
          ((l = t[i]), t.hasOwnProperty(i) && a[i] !== l && Mo(e, i, l));
      } else for (var n in t) t.hasOwnProperty(n) && Mo(e, n, t[n]);
    }
    function Wc(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var Bm = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      Ym =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Xi(e) {
      return Ym.test("" + e)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : e;
    }
    function ht() {}
    var uc = null;
    function Fc(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var Ha = null,
      Ka = null;
    function Oo(e) {
      var t = sl(e);
      if (t && (e = t.stateNode)) {
        var a = e[Ee] || null;
        e: switch (((e = t.stateNode), t.type)) {
          case "input":
            if (
              (ic(
                e,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name,
              ),
              (t = a.name),
              a.type === "radio" && t != null)
            ) {
              for (a = e; a.parentNode; ) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + Qe("" + t) + '"][type="radio"]',
                ),
                  t = 0;
                t < a.length;
                t++
              ) {
                var l = a[t];
                if (l !== e && l.form === e.form) {
                  var i = l[Ee] || null;
                  if (!i) throw Error(z(90));
                  ic(
                    l,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                ((l = a[t]), l.form === e.form && ff(l));
            }
            break e;
          case "textarea":
            pf(e, a.value, a.defaultValue);
            break e;
          case "select":
            ((t = a.value), t != null && Va(e, !!a.multiple, t, !1));
        }
      }
    }
    var zu = !1;
    function hf(e, t, a) {
      if (zu) return e(t, a);
      zu = !0;
      try {
        var l = e(t);
        return l;
      } finally {
        if (
          ((zu = !1),
          (Ha !== null || Ka !== null) &&
            (Vn(), Ha && ((t = Ha), (e = Ka), (Ka = Ha = null), Oo(t), e)))
        )
          for (t = 0; t < e.length; t++) Oo(e[t]);
      }
    }
    function Kl(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var l = a[Ee] || null;
      if (l === null) return null;
      a = l[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((l = !l.disabled) ||
            ((e = e.type),
            (l = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !l));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function") throw Error(z(231, t, typeof a));
      return a;
    }
    var xt = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      cc = !1;
    if (xt)
      try {
        ((Ta = {}),
          Object.defineProperty(Ta, "passive", {
            get: function () {
              cc = !0;
            },
          }),
          window.addEventListener("test", Ta, Ta),
          window.removeEventListener("test", Ta, Ta));
      } catch {
        cc = !1;
      }
    var Ta,
      qt = null,
      $c = null,
      Zi = null;
    function yf() {
      if (Zi) return Zi;
      var e,
        t = $c,
        a = t.length,
        l,
        i = "value" in qt ? qt.value : qt.textContent,
        n = i.length;
      for (e = 0; e < a && t[e] === i[e]; e++);
      var u = a - e;
      for (l = 1; l <= u && t[a - l] === i[n - l]; l++);
      return (Zi = i.slice(e, 1 < l ? 1 - l : void 0));
    }
    function Vi(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Oi() {
      return !0;
    }
    function Do() {
      return !1;
    }
    function we(e) {
      function t(a, l, i, n, u) {
        ((this._reactName = a),
          (this._targetInst = i),
          (this.type = l),
          (this.nativeEvent = n),
          (this.target = u),
          (this.currentTarget = null));
        for (var c in e)
          e.hasOwnProperty(c) && ((a = e[c]), (this[c] = a ? a(n) : n[c]));
        return (
          (this.isDefaultPrevented = (
            n.defaultPrevented != null
              ? n.defaultPrevented
              : n.returnValue === !1
          )
            ? Oi
            : Do),
          (this.isPropagationStopped = Do),
          this
        );
      }
      return (
        K(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = Oi));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = Oi));
          },
          persist: function () {},
          isPersistent: Oi,
        }),
        t
      );
    }
    var va = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Cn = we(va),
      fi = K({}, va, { view: 0, detail: 0 }),
      Gm = we(fi),
      xu,
      Su,
      Sl,
      Hn = K({}, fi, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Pc,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== Sl &&
                (Sl && e.type === "mousemove"
                  ? ((xu = e.screenX - Sl.screenX),
                    (Su = e.screenY - Sl.screenY))
                  : (Su = xu = 0),
                (Sl = e)),
              xu);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : Su;
        },
      }),
      No = we(Hn),
      Qm = K({}, Hn, { dataTransfer: 0 }),
      Xm = we(Qm),
      Zm = K({}, fi, { relatedTarget: 0 }),
      ju = we(Zm),
      Vm = K({}, va, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Km = we(Vm),
      Jm = K({}, va, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      Wm = we(Jm),
      Fm = K({}, va, { data: 0 }),
      _o = we(Fm),
      $m = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      Pm = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      Im = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function eg(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = Im[e])
          ? !!t[e]
          : !1;
    }
    function Pc() {
      return eg;
    }
    var tg = K({}, fi, {
        key: function (e) {
          if (e.key) {
            var t = $m[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = Vi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? Pm[e.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Pc,
        charCode: function (e) {
          return e.type === "keypress" ? Vi(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? Vi(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      ag = we(tg),
      lg = K({}, Hn, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      Uo = we(lg),
      ig = K({}, fi, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Pc,
      }),
      ng = we(ig),
      ug = K({}, va, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      cg = we(ug),
      rg = K({}, Hn, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      og = we(rg),
      sg = K({}, va, { newState: 0, oldState: 0 }),
      fg = we(sg),
      dg = [9, 13, 27, 32],
      Ic = xt && "CompositionEvent" in window,
      _l = null;
    xt && "documentMode" in document && (_l = document.documentMode);
    var pg = xt && "TextEvent" in window && !_l,
      bf = xt && (!Ic || (_l && 8 < _l && 11 >= _l)),
      Co = " ",
      Ho = !1;
    function vf(e, t) {
      switch (e) {
        case "keyup":
          return dg.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function zf(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var qa = !1;
    function mg(e, t) {
      switch (e) {
        case "compositionend":
          return zf(t);
        case "keypress":
          return t.which !== 32 ? null : ((Ho = !0), Co);
        case "textInput":
          return ((e = t.data), e === Co && Ho ? null : e);
        default:
          return null;
      }
    }
    function gg(e, t) {
      if (qa)
        return e === "compositionend" || (!Ic && vf(e, t))
          ? ((e = yf()), (Zi = $c = qt = null), (qa = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return bf && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var hg = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function qo(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!hg[e.type] : t === "textarea";
    }
    function xf(e, t, a, l) {
      (Ha ? (Ka ? Ka.push(l) : (Ka = [l])) : (Ha = l),
        (t = kn(t, "onChange")),
        0 < t.length &&
          ((a = new Cn("onChange", "change", null, a, l)),
          e.push({ event: a, listeners: t })));
    }
    var Ul = null,
      Jl = null;
    function yg(e) {
      hp(e, 0);
    }
    function qn(e) {
      var t = Ol(e);
      if (ff(t)) return e;
    }
    function Ro(e, t) {
      if (e === "change") return t;
    }
    var Sf = !1;
    xt &&
      (xt
        ? ((Ni = "oninput" in document),
          Ni ||
            ((Au = document.createElement("div")),
            Au.setAttribute("oninput", "return;"),
            (Ni = typeof Au.oninput == "function")),
          (Di = Ni))
        : (Di = !1),
      (Sf = Di && (!document.documentMode || 9 < document.documentMode)));
    var Di, Ni, Au;
    function Lo() {
      Ul && (Ul.detachEvent("onpropertychange", jf), (Jl = Ul = null));
    }
    function jf(e) {
      if (e.propertyName === "value" && qn(Jl)) {
        var t = [];
        (xf(t, Jl, e, Fc(e)), hf(yg, t));
      }
    }
    function bg(e, t, a) {
      e === "focusin"
        ? (Lo(), (Ul = t), (Jl = a), Ul.attachEvent("onpropertychange", jf))
        : e === "focusout" && Lo();
    }
    function vg(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return qn(Jl);
    }
    function zg(e, t) {
      if (e === "click") return qn(t);
    }
    function xg(e, t) {
      if (e === "input" || e === "change") return qn(t);
    }
    function Sg(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var He = typeof Object.is == "function" ? Object.is : Sg;
    function Wl(e, t) {
      if (He(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(e),
        l = Object.keys(t);
      if (a.length !== l.length) return !1;
      for (l = 0; l < a.length; l++) {
        var i = a[l];
        if (!tc.call(t, i) || !He(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Bo(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Yo(e, t) {
      var a = Bo(e);
      e = 0;
      for (var l; a; ) {
        if (a.nodeType === 3) {
          if (((l = e + a.textContent.length), e <= t && l >= t))
            return { node: a, offset: t - e };
          e = l;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = Bo(a);
      }
    }
    function Af(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Af(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function Ef(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = on(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = on(e.document);
      }
      return t;
    }
    function er(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    var jg = xt && "documentMode" in document && 11 >= document.documentMode,
      Ra = null,
      rc = null,
      Cl = null,
      oc = !1;
    function Go(e, t, a) {
      var l =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      oc ||
        Ra == null ||
        Ra !== on(l) ||
        ((l = Ra),
        "selectionStart" in l && er(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
              (l.ownerDocument && l.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (Cl && Wl(Cl, l)) ||
          ((Cl = l),
          (l = kn(rc, "onSelect")),
          0 < l.length &&
            ((t = new Cn("onSelect", "select", null, t, a)),
            e.push({ event: t, listeners: l }),
            (t.target = Ra))));
    }
    function la(e, t) {
      var a = {};
      return (
        (a[e.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + e] = "webkit" + t),
        (a["Moz" + e] = "moz" + t),
        a
      );
    }
    var La = {
        animationend: la("Animation", "AnimationEnd"),
        animationiteration: la("Animation", "AnimationIteration"),
        animationstart: la("Animation", "AnimationStart"),
        transitionrun: la("Transition", "TransitionRun"),
        transitionstart: la("Transition", "TransitionStart"),
        transitioncancel: la("Transition", "TransitionCancel"),
        transitionend: la("Transition", "TransitionEnd"),
      },
      Eu = {},
      wf = {};
    xt &&
      ((wf = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete La.animationend.animation,
        delete La.animationiteration.animation,
        delete La.animationstart.animation),
      "TransitionEvent" in window || delete La.transitionend.transition);
    function za(e) {
      if (Eu[e]) return Eu[e];
      if (!La[e]) return e;
      var t = La[e],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in wf) return (Eu[e] = t[a]);
      return e;
    }
    var kf = za("animationend"),
      Tf = za("animationiteration"),
      Mf = za("animationstart"),
      Ag = za("transitionrun"),
      Eg = za("transitionstart"),
      wg = za("transitioncancel"),
      Of = za("transitionend"),
      Df = new Map(),
      sc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    sc.push("scrollEnd");
    function $e(e, t) {
      (Df.set(e, t), ba(t, [e]));
    }
    var sn =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      Le = [],
      Ba = 0,
      tr = 0;
    function Rn() {
      for (var e = Ba, t = (tr = Ba = 0); t < e; ) {
        var a = Le[t];
        Le[t++] = null;
        var l = Le[t];
        Le[t++] = null;
        var i = Le[t];
        Le[t++] = null;
        var n = Le[t];
        if (((Le[t++] = null), l !== null && i !== null)) {
          var u = l.pending;
          (u === null ? (i.next = i) : ((i.next = u.next), (u.next = i)),
            (l.pending = i));
        }
        n !== 0 && Nf(a, i, n);
      }
    }
    function Ln(e, t, a, l) {
      ((Le[Ba++] = e),
        (Le[Ba++] = t),
        (Le[Ba++] = a),
        (Le[Ba++] = l),
        (tr |= l),
        (e.lanes |= l),
        (e = e.alternate),
        e !== null && (e.lanes |= l));
    }
    function ar(e, t, a, l) {
      return (Ln(e, t, a, l), fn(e));
    }
    function xa(e, t) {
      return (Ln(e, null, null, t), fn(e));
    }
    function Nf(e, t, a) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a);
      for (var i = !1, n = e.return; n !== null; )
        ((n.childLanes |= a),
          (l = n.alternate),
          l !== null && (l.childLanes |= a),
          n.tag === 22 &&
            ((e = n.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = n),
          (n = n.return));
      return e.tag === 3
        ? ((n = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - Ue(a)),
            (e = n.hiddenUpdates),
            (l = e[i]),
            l === null ? (e[i] = [t]) : l.push(t),
            (t.lane = a | 536870912)),
          n)
        : null;
    }
    function fn(e) {
      if (50 < Xl) throw ((Xl = 0), (Dc = null), Error(z(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var Ya = {};
    function kg(e, t, a, l) {
      ((this.tag = e),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = l),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Oe(e, t, a, l) {
      return new kg(e, t, a, l);
    }
    function lr(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function bt(e, t) {
      var a = e.alternate;
      return (
        a === null
          ? ((a = Oe(e.tag, t, e.key, e.mode)),
            (a.elementType = e.elementType),
            (a.type = e.type),
            (a.stateNode = e.stateNode),
            (a.alternate = e),
            (e.alternate = a))
          : ((a.pendingProps = t),
            (a.type = e.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = e.flags & 65011712),
        (a.childLanes = e.childLanes),
        (a.lanes = e.lanes),
        (a.child = e.child),
        (a.memoizedProps = e.memoizedProps),
        (a.memoizedState = e.memoizedState),
        (a.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = e.sibling),
        (a.index = e.index),
        (a.ref = e.ref),
        (a.refCleanup = e.refCleanup),
        a
      );
    }
    function _f(e, t) {
      e.flags &= 65011714;
      var a = e.alternate;
      return (
        a === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = a.childLanes),
            (e.lanes = a.lanes),
            (e.child = a.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = a.memoizedProps),
            (e.memoizedState = a.memoizedState),
            (e.updateQueue = a.updateQueue),
            (e.type = a.type),
            (t = a.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Ki(e, t, a, l, i, n) {
      var u = 0;
      if (((l = e), typeof e == "function")) lr(e) && (u = 1);
      else if (typeof e == "string")
        u = Oh(e, a, lt.current)
          ? 26
          : e === "html" || e === "head" || e === "body"
            ? 27
            : 5;
      else
        e: switch (e) {
          case $u:
            return (
              (e = Oe(31, a, t, i)),
              (e.elementType = $u),
              (e.lanes = n),
              e
            );
          case _a:
            return oa(a.children, i, n, t);
          case $s:
            ((u = 8), (i |= 24));
            break;
          case Ju:
            return (
              (e = Oe(12, a, t, i | 2)),
              (e.elementType = Ju),
              (e.lanes = n),
              e
            );
          case Wu:
            return (
              (e = Oe(13, a, t, i)),
              (e.elementType = Wu),
              (e.lanes = n),
              e
            );
          case Fu:
            return (
              (e = Oe(19, a, t, i)),
              (e.elementType = Fu),
              (e.lanes = n),
              e
            );
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case gt:
                  u = 10;
                  break e;
                case Ps:
                  u = 9;
                  break e;
                case Qc:
                  u = 11;
                  break e;
                case Xc:
                  u = 14;
                  break e;
                case Ot:
                  ((u = 16), (l = null));
                  break e;
              }
            ((u = 29),
              (a = Error(z(130, e === null ? "null" : typeof e, ""))),
              (l = null));
        }
      return (
        (t = Oe(u, a, t, i)),
        (t.elementType = e),
        (t.type = l),
        (t.lanes = n),
        t
      );
    }
    function oa(e, t, a, l) {
      return ((e = Oe(7, e, l, t)), (e.lanes = a), e);
    }
    function wu(e, t, a) {
      return ((e = Oe(6, e, null, t)), (e.lanes = a), e);
    }
    function Uf(e) {
      var t = Oe(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function ku(e, t, a) {
      return (
        (t = Oe(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Qo = new WeakMap();
    function Xe(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = Qo.get(e);
        return a !== void 0
          ? a
          : ((t = { value: e, source: t, stack: Ao(t) }), Qo.set(e, t), t);
      }
      return { value: e, source: t, stack: Ao(t) };
    }
    var Ga = [],
      Qa = 0,
      dn = null,
      Fl = 0,
      Ye = [],
      Ge = 0,
      Ft = null,
      et = 1,
      tt = "";
    function pt(e, t) {
      ((Ga[Qa++] = Fl), (Ga[Qa++] = dn), (dn = e), (Fl = t));
    }
    function Cf(e, t, a) {
      ((Ye[Ge++] = et), (Ye[Ge++] = tt), (Ye[Ge++] = Ft), (Ft = e));
      var l = et;
      e = tt;
      var i = 32 - Ue(l) - 1;
      ((l &= ~(1 << i)), (a += 1));
      var n = 32 - Ue(t) + i;
      if (30 < n) {
        var u = i - (i % 5);
        ((n = (l & ((1 << u) - 1)).toString(32)),
          (l >>= u),
          (i -= u),
          (et = (1 << (32 - Ue(t) + i)) | (a << i) | l),
          (tt = n + e));
      } else ((et = (1 << n) | (a << i) | l), (tt = e));
    }
    function ir(e) {
      e.return !== null && (pt(e, 1), Cf(e, 1, 0));
    }
    function nr(e) {
      for (; e === dn; )
        ((dn = Ga[--Qa]), (Ga[Qa] = null), (Fl = Ga[--Qa]), (Ga[Qa] = null));
      for (; e === Ft; )
        ((Ft = Ye[--Ge]),
          (Ye[Ge] = null),
          (tt = Ye[--Ge]),
          (Ye[Ge] = null),
          (et = Ye[--Ge]),
          (Ye[Ge] = null));
    }
    function Hf(e, t) {
      ((Ye[Ge++] = et),
        (Ye[Ge++] = tt),
        (Ye[Ge++] = Ft),
        (et = t.id),
        (tt = t.overflow),
        (Ft = e));
    }
    var de = null,
      V = null,
      C = !1,
      Gt = null,
      Ze = !1,
      fc = Error(z(519));
    function $t(e) {
      var t = Error(
        z(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw ($l(Xe(t, e)), fc);
    }
    function Xo(e) {
      var t = e.stateNode,
        a = e.type,
        l = e.memoizedProps;
      switch (((t[fe] = e), (t[Ee] = l), a)) {
        case "dialog":
          (N("cancel", t), N("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          N("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < ti.length; a++) N(ti[a], t);
          break;
        case "source":
          N("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (N("error", t), N("load", t));
          break;
        case "details":
          N("toggle", t);
          break;
        case "input":
          (N("invalid", t),
            df(
              t,
              l.value,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
              !0,
            ));
          break;
        case "select":
          N("invalid", t);
          break;
        case "textarea":
          (N("invalid", t), mf(t, l.value, l.defaultValue, l.children));
      }
      ((a = l.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        t.textContent === "" + a ||
        l.suppressHydrationWarning === !0 ||
        bp(t.textContent, a)
          ? (l.popover != null && (N("beforetoggle", t), N("toggle", t)),
            l.onScroll != null && N("scroll", t),
            l.onScrollEnd != null && N("scrollend", t),
            l.onClick != null && (t.onclick = ht),
            (t = !0))
          : (t = !1),
        t || $t(e, !0));
    }
    function Zo(e) {
      for (de = e.return; de; )
        switch (de.tag) {
          case 5:
          case 31:
          case 13:
            Ze = !1;
            return;
          case 27:
          case 3:
            Ze = !0;
            return;
          default:
            de = de.return;
        }
    }
    function Ma(e) {
      if (e !== de) return !1;
      if (!C) return (Zo(e), (C = !0), !1);
      var t = e.tag,
        a;
      if (
        ((a = t !== 3 && t !== 27) &&
          ((a = t === 5) &&
            ((a = e.type),
            (a =
              !(a !== "form" && a !== "button") ||
              Hc(e.type, e.memoizedProps))),
          (a = !a)),
        a && V && $t(e),
        Zo(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(z(317));
        V = _s(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(z(317));
        V = _s(e);
      } else
        t === 27
          ? ((t = V), ta(e.type) ? ((e = Bc), (Bc = null), (V = e)) : (V = t))
          : (V = de ? Ke(e.stateNode.nextSibling) : null);
      return !0;
    }
    function pa() {
      ((V = de = null), (C = !1));
    }
    function Tu() {
      var e = Gt;
      return (
        e !== null &&
          (je === null ? (je = e) : je.push.apply(je, e), (Gt = null)),
        e
      );
    }
    function $l(e) {
      Gt === null ? (Gt = [e]) : Gt.push(e);
    }
    var dc = it(null),
      Sa = null,
      yt = null;
    function Nt(e, t, a) {
      (Q(dc, t._currentValue), (t._currentValue = a));
    }
    function vt(e) {
      ((e._currentValue = dc.current), oe(dc));
    }
    function pc(e, t, a) {
      for (; e !== null; ) {
        var l = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), l !== null && (l.childLanes |= t))
            : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
          e === a)
        )
          break;
        e = e.return;
      }
    }
    function mc(e, t, a, l) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var n = i.dependencies;
        if (n !== null) {
          var u = i.child;
          n = n.firstContext;
          e: for (; n !== null; ) {
            var c = n;
            n = i;
            for (var r = 0; r < t.length; r++)
              if (c.context === t[r]) {
                ((n.lanes |= a),
                  (c = n.alternate),
                  c !== null && (c.lanes |= a),
                  pc(n.return, a, e),
                  l || (u = null));
                break e;
              }
            n = c.next;
          }
        } else if (i.tag === 18) {
          if (((u = i.return), u === null)) throw Error(z(341));
          ((u.lanes |= a),
            (n = u.alternate),
            n !== null && (n.lanes |= a),
            pc(u, a, e),
            (u = null));
        } else u = i.child;
        if (u !== null) u.return = i;
        else
          for (u = i; u !== null; ) {
            if (u === e) {
              u = null;
              break;
            }
            if (((i = u.sibling), i !== null)) {
              ((i.return = u.return), (u = i));
              break;
            }
            u = u.return;
          }
        i = u;
      }
    }
    function fl(e, t, a, l) {
      e = null;
      for (var i = t, n = !1; i !== null; ) {
        if (!n) {
          if ((i.flags & 524288) !== 0) n = !0;
          else if ((i.flags & 262144) !== 0) break;
        }
        if (i.tag === 10) {
          var u = i.alternate;
          if (u === null) throw Error(z(387));
          if (((u = u.memoizedProps), u !== null)) {
            var c = i.type;
            He(i.pendingProps.value, u.value) ||
              (e !== null ? e.push(c) : (e = [c]));
          }
        } else if (i === nn.current) {
          if (((u = i.alternate), u === null)) throw Error(z(387));
          u.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e !== null ? e.push(li) : (e = [li]));
        }
        i = i.return;
      }
      (e !== null && mc(t, e, a, l), (t.flags |= 262144));
    }
    function pn(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!He(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function ma(e) {
      ((Sa = e),
        (yt = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function pe(e) {
      return qf(Sa, e);
    }
    function _i(e, t) {
      return (Sa === null && ma(e), qf(e, t));
    }
    function qf(e, t) {
      var a = t._currentValue;
      if (((t = { context: t, memoizedValue: a, next: null }), yt === null)) {
        if (e === null) throw Error(z(308));
        ((yt = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else yt = yt.next = t;
      return a;
    }
    var Tg =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, l) {
                    e.push(l);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (a) {
                    return a();
                  }));
              };
            },
      Mg = ue.unstable_scheduleCallback,
      Og = ue.unstable_NormalPriority,
      le = {
        $$typeof: gt,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ur() {
      return { controller: new Tg(), data: new Map(), refCount: 0 };
    }
    function di(e) {
      (e.refCount--,
        e.refCount === 0 &&
          Mg(Og, function () {
            e.controller.abort();
          }));
    }
    var Hl = null,
      gc = 0,
      tl = 0,
      Ja = null;
    function Dg(e, t) {
      if (Hl === null) {
        var a = (Hl = []);
        ((gc = 0),
          (tl = Dr()),
          (Ja = {
            status: "pending",
            value: void 0,
            then: function (l) {
              a.push(l);
            },
          }));
      }
      return (gc++, t.then(Vo, Vo), t);
    }
    function Vo() {
      if (--gc === 0 && Hl !== null) {
        Ja !== null && (Ja.status = "fulfilled");
        var e = Hl;
        ((Hl = null), (tl = 0), (Ja = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ng(e, t) {
      var a = [],
        l = {
          status: "pending",
          value: null,
          reason: null,
          then: function (i) {
            a.push(i);
          },
        };
      return (
        e.then(
          function () {
            ((l.status = "fulfilled"), (l.value = t));
            for (var i = 0; i < a.length; i++) (0, a[i])(t);
          },
          function (i) {
            for (l.status = "rejected", l.reason = i, i = 0; i < a.length; i++)
              (0, a[i])(void 0);
          },
        ),
        l
      );
    }
    var Ko = k.S;
    k.S = function (e, t) {
      (($d = Ne()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          Dg(e, t),
        Ko !== null && Ko(e, t));
    };
    var sa = it(null);
    function cr() {
      var e = sa.current;
      return e !== null ? e : G.pooledCache;
    }
    function Ji(e, t) {
      t === null ? Q(sa, sa.current) : Q(sa, t.pool);
    }
    function Rf() {
      var e = cr();
      return e === null ? null : { parent: le._currentValue, pool: e };
    }
    var dl = Error(z(460)),
      rr = Error(z(474)),
      Bn = Error(z(542)),
      mn = { then: function () {} };
    function Jo(e) {
      return ((e = e.status), e === "fulfilled" || e === "rejected");
    }
    function Lf(e, t, a) {
      switch (
        ((a = e[a]),
        a === void 0 ? e.push(t) : a !== t && (t.then(ht, ht), (t = a)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw ((e = t.reason), Fo(e), e);
        default:
          if (typeof t.status == "string") t.then(ht, ht);
          else {
            if (((e = G), e !== null && 100 < e.shellSuspendCounter))
              throw Error(z(482));
            ((e = t),
              (e.status = "pending"),
              e.then(
                function (l) {
                  if (t.status === "pending") {
                    var i = t;
                    ((i.status = "fulfilled"), (i.value = l));
                  }
                },
                function (l) {
                  if (t.status === "pending") {
                    var i = t;
                    ((i.status = "rejected"), (i.reason = l));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((e = t.reason), Fo(e), e);
          }
          throw ((fa = t), dl);
      }
    }
    function ua(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((fa = a), dl)
          : a;
      }
    }
    var fa = null;
    function Wo() {
      if (fa === null) throw Error(z(459));
      var e = fa;
      return ((fa = null), e);
    }
    function Fo(e) {
      if (e === dl || e === Bn) throw Error(z(483));
    }
    var Wa = null,
      Pl = 0;
    function Ui(e) {
      var t = Pl;
      return ((Pl += 1), Wa === null && (Wa = []), Lf(Wa, e, t));
    }
    function jl(e, t) {
      ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
    }
    function Ci(e, t) {
      throw t.$$typeof === bm
        ? Error(z(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            z(
              31,
              e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e,
            ),
          ));
    }
    function Bf(e) {
      function t(f, o) {
        if (e) {
          var p = f.deletions;
          p === null ? ((f.deletions = [o]), (f.flags |= 16)) : p.push(o);
        }
      }
      function a(f, o) {
        if (!e) return null;
        for (; o !== null; ) (t(f, o), (o = o.sibling));
        return null;
      }
      function l(f) {
        for (var o = new Map(); f !== null; )
          (f.key !== null ? o.set(f.key, f) : o.set(f.index, f),
            (f = f.sibling));
        return o;
      }
      function i(f, o) {
        return ((f = bt(f, o)), (f.index = 0), (f.sibling = null), f);
      }
      function n(f, o, p) {
        return (
          (f.index = p),
          e
            ? ((p = f.alternate),
              p !== null
                ? ((p = p.index), p < o ? ((f.flags |= 67108866), o) : p)
                : ((f.flags |= 67108866), o))
            : ((f.flags |= 1048576), o)
        );
      }
      function u(f) {
        return (e && f.alternate === null && (f.flags |= 67108866), f);
      }
      function c(f, o, p, v) {
        return o === null || o.tag !== 6
          ? ((o = wu(p, f.mode, v)), (o.return = f), o)
          : ((o = i(o, p)), (o.return = f), o);
      }
      function r(f, o, p, v) {
        var w = p.type;
        return w === _a
          ? h(f, o, p.props.children, v, p.key)
          : o !== null &&
              (o.elementType === w ||
                (typeof w == "object" &&
                  w !== null &&
                  w.$$typeof === Ot &&
                  ua(w) === o.type))
            ? ((o = i(o, p.props)), jl(o, p), (o.return = f), o)
            : ((o = Ki(p.type, p.key, p.props, null, f.mode, v)),
              jl(o, p),
              (o.return = f),
              o);
      }
      function d(f, o, p, v) {
        return o === null ||
          o.tag !== 4 ||
          o.stateNode.containerInfo !== p.containerInfo ||
          o.stateNode.implementation !== p.implementation
          ? ((o = ku(p, f.mode, v)), (o.return = f), o)
          : ((o = i(o, p.children || [])), (o.return = f), o);
      }
      function h(f, o, p, v, w) {
        return o === null || o.tag !== 7
          ? ((o = oa(p, f.mode, v, w)), (o.return = f), o)
          : ((o = i(o, p)), (o.return = f), o);
      }
      function b(f, o, p) {
        if (
          (typeof o == "string" && o !== "") ||
          typeof o == "number" ||
          typeof o == "bigint"
        )
          return ((o = wu("" + o, f.mode, p)), (o.return = f), o);
        if (typeof o == "object" && o !== null) {
          switch (o.$$typeof) {
            case Ei:
              return (
                (p = Ki(o.type, o.key, o.props, null, f.mode, p)),
                jl(p, o),
                (p.return = f),
                p
              );
            case Tl:
              return ((o = ku(o, f.mode, p)), (o.return = f), o);
            case Ot:
              return ((o = ua(o)), b(f, o, p));
          }
          if (Ml(o) || xl(o))
            return ((o = oa(o, f.mode, p, null)), (o.return = f), o);
          if (typeof o.then == "function") return b(f, Ui(o), p);
          if (o.$$typeof === gt) return b(f, _i(f, o), p);
          Ci(f, o);
        }
        return null;
      }
      function m(f, o, p, v) {
        var w = o !== null ? o.key : null;
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return w !== null ? null : c(f, o, "" + p, v);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Ei:
              return p.key === w ? r(f, o, p, v) : null;
            case Tl:
              return p.key === w ? d(f, o, p, v) : null;
            case Ot:
              return ((p = ua(p)), m(f, o, p, v));
          }
          if (Ml(p) || xl(p)) return w !== null ? null : h(f, o, p, v, null);
          if (typeof p.then == "function") return m(f, o, Ui(p), v);
          if (p.$$typeof === gt) return m(f, o, _i(f, p), v);
          Ci(f, p);
        }
        return null;
      }
      function g(f, o, p, v, w) {
        if (
          (typeof v == "string" && v !== "") ||
          typeof v == "number" ||
          typeof v == "bigint"
        )
          return ((f = f.get(p) || null), c(o, f, "" + v, w));
        if (typeof v == "object" && v !== null) {
          switch (v.$$typeof) {
            case Ei:
              return (
                (f = f.get(v.key === null ? p : v.key) || null),
                r(o, f, v, w)
              );
            case Tl:
              return (
                (f = f.get(v.key === null ? p : v.key) || null),
                d(o, f, v, w)
              );
            case Ot:
              return ((v = ua(v)), g(f, o, p, v, w));
          }
          if (Ml(v) || xl(v))
            return ((f = f.get(p) || null), h(o, f, v, w, null));
          if (typeof v.then == "function") return g(f, o, p, Ui(v), w);
          if (v.$$typeof === gt) return g(f, o, p, _i(o, v), w);
          Ci(o, v);
        }
        return null;
      }
      function A(f, o, p, v) {
        for (
          var w = null, D = null, j = o, y = (o = 0), S = null;
          j !== null && y < p.length;
          y++
        ) {
          j.index > y ? ((S = j), (j = null)) : (S = j.sibling);
          var T = m(f, j, p[y], v);
          if (T === null) {
            j === null && (j = S);
            break;
          }
          (e && j && T.alternate === null && t(f, j),
            (o = n(T, o, y)),
            D === null ? (w = T) : (D.sibling = T),
            (D = T),
            (j = S));
        }
        if (y === p.length) return (a(f, j), C && pt(f, y), w);
        if (j === null) {
          for (; y < p.length; y++)
            ((j = b(f, p[y], v)),
              j !== null &&
                ((o = n(j, o, y)),
                D === null ? (w = j) : (D.sibling = j),
                (D = j)));
          return (C && pt(f, y), w);
        }
        for (j = l(j); y < p.length; y++)
          ((S = g(j, f, y, p[y], v)),
            S !== null &&
              (e &&
                S.alternate !== null &&
                j.delete(S.key === null ? y : S.key),
              (o = n(S, o, y)),
              D === null ? (w = S) : (D.sibling = S),
              (D = S)));
        return (
          e &&
            j.forEach(function (J) {
              return t(f, J);
            }),
          C && pt(f, y),
          w
        );
      }
      function x(f, o, p, v) {
        if (p == null) throw Error(z(151));
        for (
          var w = null, D = null, j = o, y = (o = 0), S = null, T = p.next();
          j !== null && !T.done;
          y++, T = p.next()
        ) {
          j.index > y ? ((S = j), (j = null)) : (S = j.sibling);
          var J = m(f, j, T.value, v);
          if (J === null) {
            j === null && (j = S);
            break;
          }
          (e && j && J.alternate === null && t(f, j),
            (o = n(J, o, y)),
            D === null ? (w = J) : (D.sibling = J),
            (D = J),
            (j = S));
        }
        if (T.done) return (a(f, j), C && pt(f, y), w);
        if (j === null) {
          for (; !T.done; y++, T = p.next())
            ((T = b(f, T.value, v)),
              T !== null &&
                ((o = n(T, o, y)),
                D === null ? (w = T) : (D.sibling = T),
                (D = T)));
          return (C && pt(f, y), w);
        }
        for (j = l(j); !T.done; y++, T = p.next())
          ((T = g(j, f, y, T.value, v)),
            T !== null &&
              (e &&
                T.alternate !== null &&
                j.delete(T.key === null ? y : T.key),
              (o = n(T, o, y)),
              D === null ? (w = T) : (D.sibling = T),
              (D = T)));
        return (
          e &&
            j.forEach(function (ve) {
              return t(f, ve);
            }),
          C && pt(f, y),
          w
        );
      }
      function E(f, o, p, v) {
        if (
          (typeof p == "object" &&
            p !== null &&
            p.type === _a &&
            p.key === null &&
            (p = p.props.children),
          typeof p == "object" && p !== null)
        ) {
          switch (p.$$typeof) {
            case Ei:
              e: {
                for (var w = p.key; o !== null; ) {
                  if (o.key === w) {
                    if (((w = p.type), w === _a)) {
                      if (o.tag === 7) {
                        (a(f, o.sibling),
                          (v = i(o, p.props.children)),
                          (v.return = f),
                          (f = v));
                        break e;
                      }
                    } else if (
                      o.elementType === w ||
                      (typeof w == "object" &&
                        w !== null &&
                        w.$$typeof === Ot &&
                        ua(w) === o.type)
                    ) {
                      (a(f, o.sibling),
                        (v = i(o, p.props)),
                        jl(v, p),
                        (v.return = f),
                        (f = v));
                      break e;
                    }
                    a(f, o);
                    break;
                  } else t(f, o);
                  o = o.sibling;
                }
                p.type === _a
                  ? ((v = oa(p.props.children, f.mode, v, p.key)),
                    (v.return = f),
                    (f = v))
                  : ((v = Ki(p.type, p.key, p.props, null, f.mode, v)),
                    jl(v, p),
                    (v.return = f),
                    (f = v));
              }
              return u(f);
            case Tl:
              e: {
                for (w = p.key; o !== null; ) {
                  if (o.key === w)
                    if (
                      o.tag === 4 &&
                      o.stateNode.containerInfo === p.containerInfo &&
                      o.stateNode.implementation === p.implementation
                    ) {
                      (a(f, o.sibling),
                        (v = i(o, p.children || [])),
                        (v.return = f),
                        (f = v));
                      break e;
                    } else {
                      a(f, o);
                      break;
                    }
                  else t(f, o);
                  o = o.sibling;
                }
                ((v = ku(p, f.mode, v)), (v.return = f), (f = v));
              }
              return u(f);
            case Ot:
              return ((p = ua(p)), E(f, o, p, v));
          }
          if (Ml(p)) return A(f, o, p, v);
          if (xl(p)) {
            if (((w = xl(p)), typeof w != "function")) throw Error(z(150));
            return ((p = w.call(p)), x(f, o, p, v));
          }
          if (typeof p.then == "function") return E(f, o, Ui(p), v);
          if (p.$$typeof === gt) return E(f, o, _i(f, p), v);
          Ci(f, p);
        }
        return (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
          ? ((p = "" + p),
            o !== null && o.tag === 6
              ? (a(f, o.sibling), (v = i(o, p)), (v.return = f), (f = v))
              : (a(f, o), (v = wu(p, f.mode, v)), (v.return = f), (f = v)),
            u(f))
          : a(f, o);
      }
      return function (f, o, p, v) {
        try {
          Pl = 0;
          var w = E(f, o, p, v);
          return ((Wa = null), w);
        } catch (j) {
          if (j === dl || j === Bn) throw j;
          var D = Oe(29, j, null, f.mode);
          return ((D.lanes = v), (D.return = f), D);
        }
      };
    }
    var ga = Bf(!0),
      Yf = Bf(!1),
      Dt = !1;
    function or(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function hc(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Qt(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Xt(e, t, a) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (((l = l.shared), (H & 2) !== 0)) {
        var i = l.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (l.pending = t),
          (t = fn(e)),
          Nf(e, null, a),
          t
        );
      }
      return (Ln(e, l, t, a), fn(e));
    }
    function ql(e, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194048) !== 0))
      ) {
        var l = t.lanes;
        ((l &= e.pendingLanes), (a |= l), (t.lanes = a), nf(e, a));
      }
    }
    function Mu(e, t) {
      var a = e.updateQueue,
        l = e.alternate;
      if (l !== null && ((l = l.updateQueue), a === l)) {
        var i = null,
          n = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var u = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            (n === null ? (i = n = u) : (n = n.next = u), (a = a.next));
          } while (a !== null);
          n === null ? (i = n = t) : (n = n.next = t);
        } else i = n = t;
        ((a = {
          baseState: l.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: n,
          shared: l.shared,
          callbacks: l.callbacks,
        }),
          (e.updateQueue = a));
        return;
      }
      ((e = a.lastBaseUpdate),
        e === null ? (a.firstBaseUpdate = t) : (e.next = t),
        (a.lastBaseUpdate = t));
    }
    var yc = !1;
    function Rl() {
      if (yc) {
        var e = Ja;
        if (e !== null) throw e;
      }
    }
    function Ll(e, t, a, l) {
      yc = !1;
      var i = e.updateQueue;
      Dt = !1;
      var n = i.firstBaseUpdate,
        u = i.lastBaseUpdate,
        c = i.shared.pending;
      if (c !== null) {
        i.shared.pending = null;
        var r = c,
          d = r.next;
        ((r.next = null), u === null ? (n = d) : (u.next = d), (u = r));
        var h = e.alternate;
        h !== null &&
          ((h = h.updateQueue),
          (c = h.lastBaseUpdate),
          c !== u &&
            (c === null ? (h.firstBaseUpdate = d) : (c.next = d),
            (h.lastBaseUpdate = r)));
      }
      if (n !== null) {
        var b = i.baseState;
        ((u = 0), (h = d = r = null), (c = n));
        do {
          var m = c.lane & -536870913,
            g = m !== c.lane;
          if (g ? (U & m) === m : (l & m) === m) {
            (m !== 0 && m === tl && (yc = !0),
              h !== null &&
                (h = h.next =
                  {
                    lane: 0,
                    tag: c.tag,
                    payload: c.payload,
                    callback: null,
                    next: null,
                  }));
            e: {
              var A = e,
                x = c;
              m = t;
              var E = a;
              switch (x.tag) {
                case 1:
                  if (((A = x.payload), typeof A == "function")) {
                    b = A.call(E, b, m);
                    break e;
                  }
                  b = A;
                  break e;
                case 3:
                  A.flags = (A.flags & -65537) | 128;
                case 0:
                  if (
                    ((A = x.payload),
                    (m = typeof A == "function" ? A.call(E, b, m) : A),
                    m == null)
                  )
                    break e;
                  b = K({}, b, m);
                  break e;
                case 2:
                  Dt = !0;
              }
            }
            ((m = c.callback),
              m !== null &&
                ((e.flags |= 64),
                g && (e.flags |= 8192),
                (g = i.callbacks),
                g === null ? (i.callbacks = [m]) : g.push(m)));
          } else
            ((g = {
              lane: m,
              tag: c.tag,
              payload: c.payload,
              callback: c.callback,
              next: null,
            }),
              h === null ? ((d = h = g), (r = b)) : (h = h.next = g),
              (u |= m));
          if (((c = c.next), c === null)) {
            if (((c = i.shared.pending), c === null)) break;
            ((g = c),
              (c = g.next),
              (g.next = null),
              (i.lastBaseUpdate = g),
              (i.shared.pending = null));
          }
        } while (!0);
        (h === null && (r = b),
          (i.baseState = r),
          (i.firstBaseUpdate = d),
          (i.lastBaseUpdate = h),
          n === null && (i.shared.lanes = 0),
          (It |= u),
          (e.lanes = u),
          (e.memoizedState = b));
      }
    }
    function Gf(e, t) {
      if (typeof e != "function") throw Error(z(191, e));
      e.call(t);
    }
    function Qf(e, t) {
      var a = e.callbacks;
      if (a !== null)
        for (e.callbacks = null, e = 0; e < a.length; e++) Gf(a[e], t);
    }
    var al = it(null),
      gn = it(0);
    function $o(e, t) {
      ((e = Et), Q(gn, e), Q(al, t), (Et = e | t.baseLanes));
    }
    function bc() {
      (Q(gn, Et), Q(al, al.current));
    }
    function sr() {
      ((Et = gn.current), oe(al), oe(gn));
    }
    var qe = it(null),
      Ve = null;
    function _t(e) {
      var t = e.alternate;
      (Q(I, I.current & 1),
        Q(qe, e),
        Ve === null &&
          (t === null || al.current !== null || t.memoizedState !== null) &&
          (Ve = e));
    }
    function vc(e) {
      (Q(I, I.current), Q(qe, e), Ve === null && (Ve = e));
    }
    function Xf(e) {
      e.tag === 22
        ? (Q(I, I.current), Q(qe, e), Ve === null && (Ve = e))
        : Ut(e);
    }
    function Ut() {
      (Q(I, I.current), Q(qe, qe.current));
    }
    function Me(e) {
      (oe(qe), Ve === e && (Ve = null), oe(I));
    }
    var I = it(0);
    function hn(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || Rc(a) || Lc(a)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === "forwards" ||
            t.memoizedProps.revealOrder === "backwards" ||
            t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            t.memoizedProps.revealOrder === "together")
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var St = 0,
      O = null,
      Y = null,
      te = null,
      yn = !1,
      Fa = !1,
      ha = !1,
      bn = 0,
      Il = 0,
      $a = null,
      _g = 0;
    function $() {
      throw Error(z(321));
    }
    function fr(e, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!He(e[a], t[a])) return !1;
      return !0;
    }
    function dr(e, t, a, l, i, n) {
      return (
        (St = n),
        (O = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (k.H = e === null || e.memoizedState === null ? xd : jr),
        (ha = !1),
        (n = a(l, i)),
        (ha = !1),
        Fa && (n = Vf(t, a, l, i)),
        Zf(e),
        n
      );
    }
    function Zf(e) {
      k.H = ei;
      var t = Y !== null && Y.next !== null;
      if (((St = 0), (te = Y = O = null), (yn = !1), (Il = 0), ($a = null), t))
        throw Error(z(300));
      e === null ||
        ie ||
        ((e = e.dependencies), e !== null && pn(e) && (ie = !0));
    }
    function Vf(e, t, a, l) {
      O = e;
      var i = 0;
      do {
        if ((Fa && ($a = null), (Il = 0), (Fa = !1), 25 <= i))
          throw Error(z(301));
        if (((i += 1), (te = Y = null), e.updateQueue != null)) {
          var n = e.updateQueue;
          ((n.lastEffect = null),
            (n.events = null),
            (n.stores = null),
            n.memoCache != null && (n.memoCache.index = 0));
        }
        ((k.H = Sd), (n = t(a, l)));
      } while (Fa);
      return n;
    }
    function Ug() {
      var e = k.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == "function" ? pi(t) : t),
        (e = e.useState()[0]),
        (Y !== null ? Y.memoizedState : null) !== e && (O.flags |= 1024),
        t
      );
    }
    function pr() {
      var e = bn !== 0;
      return ((bn = 0), e);
    }
    function mr(e, t, a) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
    }
    function gr(e) {
      if (yn) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        yn = !1;
      }
      ((St = 0), (te = Y = O = null), (Fa = !1), (Il = bn = 0), ($a = null));
    }
    function be() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        te === null ? (O.memoizedState = te = e) : (te = te.next = e),
        te
      );
    }
    function ee() {
      if (Y === null) {
        var e = O.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Y.next;
      var t = te === null ? O.memoizedState : te.next;
      if (t !== null) ((te = t), (Y = e));
      else {
        if (e === null)
          throw O.alternate === null ? Error(z(467)) : Error(z(310));
        ((Y = e),
          (e = {
            memoizedState: Y.memoizedState,
            baseState: Y.baseState,
            baseQueue: Y.baseQueue,
            queue: Y.queue,
            next: null,
          }),
          te === null ? (O.memoizedState = te = e) : (te = te.next = e));
      }
      return te;
    }
    function Yn() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function pi(e) {
      var t = Il;
      return (
        (Il += 1),
        $a === null && ($a = []),
        (e = Lf($a, e, t)),
        (t = O),
        (te === null ? t.memoizedState : te.next) === null &&
          ((t = t.alternate),
          (k.H = t === null || t.memoizedState === null ? xd : jr)),
        e
      );
    }
    function Gn(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return pi(e);
        if (e.$$typeof === gt) return pe(e);
      }
      throw Error(z(438, String(e)));
    }
    function hr(e) {
      var t = null,
        a = O.updateQueue;
      if ((a !== null && (t = a.memoCache), t == null)) {
        var l = O.alternate;
        l !== null &&
          ((l = l.updateQueue),
          l !== null &&
            ((l = l.memoCache),
            l != null &&
              (t = {
                data: l.data.map(function (i) {
                  return i.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        a === null && ((a = Yn()), (O.updateQueue = a)),
        (a.memoCache = t),
        (a = t.data[t.index]),
        a === void 0)
      )
        for (a = t.data[t.index] = Array(e), l = 0; l < e; l++) a[l] = vm;
      return (t.index++, a);
    }
    function jt(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Wi(e) {
      var t = ee();
      return yr(t, Y, e);
    }
    function yr(e, t, a) {
      var l = e.queue;
      if (l === null) throw Error(z(311));
      l.lastRenderedReducer = a;
      var i = e.baseQueue,
        n = l.pending;
      if (n !== null) {
        if (i !== null) {
          var u = i.next;
          ((i.next = n.next), (n.next = u));
        }
        ((t.baseQueue = i = n), (l.pending = null));
      }
      if (((n = e.baseState), i === null)) e.memoizedState = n;
      else {
        t = i.next;
        var c = (u = null),
          r = null,
          d = t,
          h = !1;
        do {
          var b = d.lane & -536870913;
          if (b !== d.lane ? (U & b) === b : (St & b) === b) {
            var m = d.revertLane;
            if (m === 0)
              (r !== null &&
                (r = r.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: d.action,
                    hasEagerState: d.hasEagerState,
                    eagerState: d.eagerState,
                    next: null,
                  }),
                b === tl && (h = !0));
            else if ((St & m) === m) {
              ((d = d.next), m === tl && (h = !0));
              continue;
            } else
              ((b = {
                lane: 0,
                revertLane: d.revertLane,
                gesture: null,
                action: d.action,
                hasEagerState: d.hasEagerState,
                eagerState: d.eagerState,
                next: null,
              }),
                r === null ? ((c = r = b), (u = n)) : (r = r.next = b),
                (O.lanes |= m),
                (It |= m));
            ((b = d.action),
              ha && a(n, b),
              (n = d.hasEagerState ? d.eagerState : a(n, b)));
          } else
            ((m = {
              lane: b,
              revertLane: d.revertLane,
              gesture: d.gesture,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null,
            }),
              r === null ? ((c = r = m), (u = n)) : (r = r.next = m),
              (O.lanes |= b),
              (It |= b));
          d = d.next;
        } while (d !== null && d !== t);
        if (
          (r === null ? (u = n) : (r.next = c),
          !He(n, e.memoizedState) && ((ie = !0), h && ((a = Ja), a !== null)))
        )
          throw a;
        ((e.memoizedState = n),
          (e.baseState = u),
          (e.baseQueue = r),
          (l.lastRenderedState = n));
      }
      return (i === null && (l.lanes = 0), [e.memoizedState, l.dispatch]);
    }
    function Ou(e) {
      var t = ee(),
        a = t.queue;
      if (a === null) throw Error(z(311));
      a.lastRenderedReducer = e;
      var l = a.dispatch,
        i = a.pending,
        n = t.memoizedState;
      if (i !== null) {
        a.pending = null;
        var u = (i = i.next);
        do ((n = e(n, u.action)), (u = u.next));
        while (u !== i);
        (He(n, t.memoizedState) || (ie = !0),
          (t.memoizedState = n),
          t.baseQueue === null && (t.baseState = n),
          (a.lastRenderedState = n));
      }
      return [n, l];
    }
    function Kf(e, t, a) {
      var l = O,
        i = ee(),
        n = C;
      if (n) {
        if (a === void 0) throw Error(z(407));
        a = a();
      } else a = t();
      var u = !He((Y || i).memoizedState, a);
      if (
        (u && ((i.memoizedState = a), (ie = !0)),
        (i = i.queue),
        br(Ff.bind(null, l, i, e), [e]),
        i.getSnapshot !== t || u || (te !== null && te.memoizedState.tag & 1))
      ) {
        if (
          ((l.flags |= 2048),
          ll(9, { destroy: void 0 }, Wf.bind(null, l, i, a, t), null),
          G === null)
        )
          throw Error(z(349));
        n || (St & 127) !== 0 || Jf(l, t, a);
      }
      return a;
    }
    function Jf(e, t, a) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: a }),
        (t = O.updateQueue),
        t === null
          ? ((t = Yn()), (O.updateQueue = t), (t.stores = [e]))
          : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
    }
    function Wf(e, t, a, l) {
      ((t.value = a), (t.getSnapshot = l), $f(t) && Pf(e));
    }
    function Ff(e, t, a) {
      return a(function () {
        $f(t) && Pf(e);
      });
    }
    function $f(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !He(e, a);
      } catch {
        return !0;
      }
    }
    function Pf(e) {
      var t = xa(e, 2);
      t !== null && Ae(t, e, 2);
    }
    function zc(e) {
      var t = be();
      if (typeof e == "function") {
        var a = e;
        if (((e = a()), ha)) {
          Ht(!0);
          try {
            a();
          } finally {
            Ht(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: jt,
          lastRenderedState: e,
        }),
        t
      );
    }
    function If(e, t, a, l) {
      return ((e.baseState = a), yr(e, Y, typeof l == "function" ? l : jt));
    }
    function Cg(e, t, a, l, i) {
      if (Xn(e)) throw Error(z(485));
      if (((e = t.action), e !== null)) {
        var n = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (u) {
            n.listeners.push(u);
          },
        };
        (k.T !== null ? a(!0) : (n.isTransition = !1),
          l(n),
          (a = t.pending),
          a === null
            ? ((n.next = t.pending = n), ed(t, n))
            : ((n.next = a.next), (t.pending = a.next = n)));
      }
    }
    function ed(e, t) {
      var a = t.action,
        l = t.payload,
        i = e.state;
      if (t.isTransition) {
        var n = k.T,
          u = {};
        k.T = u;
        try {
          var c = a(i, l),
            r = k.S;
          (r !== null && r(u, c), Po(e, t, c));
        } catch (d) {
          xc(e, t, d);
        } finally {
          (n !== null && u.types !== null && (n.types = u.types), (k.T = n));
        }
      } else
        try {
          ((n = a(i, l)), Po(e, t, n));
        } catch (d) {
          xc(e, t, d);
        }
    }
    function Po(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (l) {
              Io(e, t, l);
            },
            function (l) {
              return xc(e, t, l);
            },
          )
        : Io(e, t, a);
    }
    function Io(e, t, a) {
      ((t.status = "fulfilled"),
        (t.value = a),
        td(t),
        (e.state = a),
        (t = e.pending),
        t !== null &&
          ((a = t.next),
          a === t
            ? (e.pending = null)
            : ((a = a.next), (t.next = a), ed(e, a))));
    }
    function xc(e, t, a) {
      var l = e.pending;
      if (((e.pending = null), l !== null)) {
        l = l.next;
        do ((t.status = "rejected"), (t.reason = a), td(t), (t = t.next));
        while (t !== l);
      }
      e.action = null;
    }
    function td(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function ad(e, t) {
      return t;
    }
    function es(e, t) {
      if (C) {
        var a = G.formState;
        if (a !== null) {
          e: {
            var l = O;
            if (C) {
              if (V) {
                t: {
                  for (var i = V, n = Ze; i.nodeType !== 8; ) {
                    if (!n) {
                      i = null;
                      break t;
                    }
                    if (((i = Ke(i.nextSibling)), i === null)) {
                      i = null;
                      break t;
                    }
                  }
                  ((n = i.data), (i = n === "F!" || n === "F" ? i : null));
                }
                if (i) {
                  ((V = Ke(i.nextSibling)), (l = i.data === "F!"));
                  break e;
                }
              }
              $t(l);
            }
            l = !1;
          }
          l && (t = a[0]);
        }
      }
      return (
        (a = be()),
        (a.memoizedState = a.baseState = t),
        (l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ad,
          lastRenderedState: t,
        }),
        (a.queue = l),
        (a = bd.bind(null, O, l)),
        (l.dispatch = a),
        (l = zc(!1)),
        (n = Sr.bind(null, O, !1, l.queue)),
        (l = be()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (l.queue = i),
        (a = Cg.bind(null, O, i, n, a)),
        (i.dispatch = a),
        (l.memoizedState = e),
        [t, a, !1]
      );
    }
    function ts(e) {
      var t = ee();
      return ld(t, Y, e);
    }
    function ld(e, t, a) {
      if (
        ((t = yr(e, t, ad)[0]),
        (e = Wi(jt)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var l = pi(t);
        } catch (u) {
          throw u === dl ? Bn : u;
        }
      else l = t;
      t = ee();
      var i = t.queue,
        n = i.dispatch;
      return (
        a !== t.memoizedState &&
          ((O.flags |= 2048),
          ll(9, { destroy: void 0 }, Hg.bind(null, i, a), null)),
        [l, n, e]
      );
    }
    function Hg(e, t) {
      e.action = t;
    }
    function as(e) {
      var t = ee(),
        a = Y;
      if (a !== null) return ld(t, a, e);
      (ee(), (t = t.memoizedState), (a = ee()));
      var l = a.queue.dispatch;
      return ((a.memoizedState = e), [t, l, !1]);
    }
    function ll(e, t, a, l) {
      return (
        (e = { tag: e, create: a, deps: l, inst: t, next: null }),
        (t = O.updateQueue),
        t === null && ((t = Yn()), (O.updateQueue = t)),
        (a = t.lastEffect),
        a === null
          ? (t.lastEffect = e.next = e)
          : ((l = a.next), (a.next = e), (e.next = l), (t.lastEffect = e)),
        e
      );
    }
    function id() {
      return ee().memoizedState;
    }
    function Fi(e, t, a, l) {
      var i = be();
      ((O.flags |= e),
        (i.memoizedState = ll(
          1 | t,
          { destroy: void 0 },
          a,
          l === void 0 ? null : l,
        )));
    }
    function Qn(e, t, a, l) {
      var i = ee();
      l = l === void 0 ? null : l;
      var n = i.memoizedState.inst;
      Y !== null && l !== null && fr(l, Y.memoizedState.deps)
        ? (i.memoizedState = ll(t, n, a, l))
        : ((O.flags |= e), (i.memoizedState = ll(1 | t, n, a, l)));
    }
    function ls(e, t) {
      Fi(8390656, 8, e, t);
    }
    function br(e, t) {
      Qn(2048, 8, e, t);
    }
    function qg(e) {
      O.flags |= 4;
      var t = O.updateQueue;
      if (t === null) ((t = Yn()), (O.updateQueue = t), (t.events = [e]));
      else {
        var a = t.events;
        a === null ? (t.events = [e]) : a.push(e);
      }
    }
    function nd(e) {
      var t = ee().memoizedState;
      return (
        qg({ ref: t, nextImpl: e }),
        function () {
          if ((H & 2) !== 0) throw Error(z(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function ud(e, t) {
      return Qn(4, 2, e, t);
    }
    function cd(e, t) {
      return Qn(4, 4, e, t);
    }
    function rd(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function () {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function od(e, t, a) {
      ((a = a != null ? a.concat([e]) : null),
        Qn(4, 4, rd.bind(null, t, e), a));
    }
    function vr() {}
    function sd(e, t) {
      var a = ee();
      t = t === void 0 ? null : t;
      var l = a.memoizedState;
      return t !== null && fr(t, l[1]) ? l[0] : ((a.memoizedState = [e, t]), e);
    }
    function fd(e, t) {
      var a = ee();
      t = t === void 0 ? null : t;
      var l = a.memoizedState;
      if (t !== null && fr(t, l[1])) return l[0];
      if (((l = e()), ha)) {
        Ht(!0);
        try {
          e();
        } finally {
          Ht(!1);
        }
      }
      return ((a.memoizedState = [l, t]), l);
    }
    function zr(e, t, a) {
      return a === void 0 || ((St & 1073741824) !== 0 && (U & 261930) === 0)
        ? (e.memoizedState = t)
        : ((e.memoizedState = a), (e = Id()), (O.lanes |= e), (It |= e), a);
    }
    function dd(e, t, a, l) {
      return He(a, t)
        ? a
        : al.current !== null
          ? ((e = zr(e, a, l)), He(e, t) || (ie = !0), e)
          : (St & 42) === 0 || ((St & 1073741824) !== 0 && (U & 261930) === 0)
            ? ((ie = !0), (e.memoizedState = a))
            : ((e = Id()), (O.lanes |= e), (It |= e), t);
    }
    function pd(e, t, a, l, i) {
      var n = q.p;
      q.p = n !== 0 && 8 > n ? n : 8;
      var u = k.T,
        c = {};
      ((k.T = c), Sr(e, !1, t, a));
      try {
        var r = i(),
          d = k.S;
        if (
          (d !== null && d(c, r),
          r !== null && typeof r == "object" && typeof r.then == "function")
        ) {
          var h = Ng(r, l);
          Bl(e, t, h, Ce(e));
        } else Bl(e, t, l, Ce(e));
      } catch (b) {
        Bl(e, t, { then: function () {}, status: "rejected", reason: b }, Ce());
      } finally {
        ((q.p = n),
          u !== null && c.types !== null && (u.types = c.types),
          (k.T = u));
      }
    }
    function Rg() {}
    function Sc(e, t, a, l) {
      if (e.tag !== 5) throw Error(z(476));
      var i = md(e).queue;
      pd(
        e,
        i,
        t,
        ra,
        a === null
          ? Rg
          : function () {
              return (gd(e), a(l));
            },
      );
    }
    function md(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ra,
        baseState: ra,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: jt,
          lastRenderedState: ra,
        },
        next: null,
      };
      var a = {};
      return (
        (t.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: jt,
            lastRenderedState: a,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function gd(e) {
      var t = md(e);
      (t.next === null && (t = e.alternate.memoizedState),
        Bl(e, t.next.queue, {}, Ce()));
    }
    function xr() {
      return pe(li);
    }
    function hd() {
      return ee().memoizedState;
    }
    function yd() {
      return ee().memoizedState;
    }
    function Lg(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = Ce();
            e = Qt(a);
            var l = Xt(t, e, a);
            (l !== null && (Ae(l, t, a), ql(l, t, a)),
              (t = { cache: ur() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function Bg(e, t, a) {
      var l = Ce();
      ((a = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Xn(e)
          ? vd(t, a)
          : ((a = ar(e, t, a, l)), a !== null && (Ae(a, e, l), zd(a, t, l))));
    }
    function bd(e, t, a) {
      var l = Ce();
      Bl(e, t, a, l);
    }
    function Bl(e, t, a, l) {
      var i = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Xn(e)) vd(t, i);
      else {
        var n = e.alternate;
        if (
          e.lanes === 0 &&
          (n === null || n.lanes === 0) &&
          ((n = t.lastRenderedReducer), n !== null)
        )
          try {
            var u = t.lastRenderedState,
              c = n(u, a);
            if (((i.hasEagerState = !0), (i.eagerState = c), He(c, u)))
              return (Ln(e, t, i, 0), G === null && Rn(), !1);
          } catch {}
        if (((a = ar(e, t, i, l)), a !== null))
          return (Ae(a, e, l), zd(a, t, l), !0);
      }
      return !1;
    }
    function Sr(e, t, a, l) {
      if (
        ((l = {
          lane: 2,
          revertLane: Dr(),
          gesture: null,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Xn(e))
      ) {
        if (t) throw Error(z(479));
      } else ((t = ar(e, a, l, 2)), t !== null && Ae(t, e, 2));
    }
    function Xn(e) {
      var t = e.alternate;
      return e === O || (t !== null && t === O);
    }
    function vd(e, t) {
      Fa = yn = !0;
      var a = e.pending;
      (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (e.pending = t));
    }
    function zd(e, t, a) {
      if ((a & 4194048) !== 0) {
        var l = t.lanes;
        ((l &= e.pendingLanes), (a |= l), (t.lanes = a), nf(e, a));
      }
    }
    var ei = {
      readContext: pe,
      use: Gn,
      useCallback: $,
      useContext: $,
      useEffect: $,
      useImperativeHandle: $,
      useLayoutEffect: $,
      useInsertionEffect: $,
      useMemo: $,
      useReducer: $,
      useRef: $,
      useState: $,
      useDebugValue: $,
      useDeferredValue: $,
      useTransition: $,
      useSyncExternalStore: $,
      useId: $,
      useHostTransitionStatus: $,
      useFormState: $,
      useActionState: $,
      useOptimistic: $,
      useMemoCache: $,
      useCacheRefresh: $,
    };
    ei.useEffectEvent = $;
    var xd = {
        readContext: pe,
        use: Gn,
        useCallback: function (e, t) {
          return ((be().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: pe,
        useEffect: ls,
        useImperativeHandle: function (e, t, a) {
          ((a = a != null ? a.concat([e]) : null),
            Fi(4194308, 4, rd.bind(null, t, e), a));
        },
        useLayoutEffect: function (e, t) {
          return Fi(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Fi(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var a = be();
          t = t === void 0 ? null : t;
          var l = e();
          if (ha) {
            Ht(!0);
            try {
              e();
            } finally {
              Ht(!1);
            }
          }
          return ((a.memoizedState = [l, t]), l);
        },
        useReducer: function (e, t, a) {
          var l = be();
          if (a !== void 0) {
            var i = a(t);
            if (ha) {
              Ht(!0);
              try {
                a(t);
              } finally {
                Ht(!1);
              }
            }
          } else i = t;
          return (
            (l.memoizedState = l.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (l.queue = e),
            (e = e.dispatch = Bg.bind(null, O, e)),
            [l.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = be();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = zc(e);
          var t = e.queue,
            a = bd.bind(null, O, t);
          return ((t.dispatch = a), [e.memoizedState, a]);
        },
        useDebugValue: vr,
        useDeferredValue: function (e, t) {
          var a = be();
          return zr(a, e, t);
        },
        useTransition: function () {
          var e = zc(!1);
          return (
            (e = pd.bind(null, O, e.queue, !0, !1)),
            (be().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, a) {
          var l = O,
            i = be();
          if (C) {
            if (a === void 0) throw Error(z(407));
            a = a();
          } else {
            if (((a = t()), G === null)) throw Error(z(349));
            (U & 127) !== 0 || Jf(l, t, a);
          }
          i.memoizedState = a;
          var n = { value: a, getSnapshot: t };
          return (
            (i.queue = n),
            ls(Ff.bind(null, l, n, e), [e]),
            (l.flags |= 2048),
            ll(9, { destroy: void 0 }, Wf.bind(null, l, n, a, t), null),
            a
          );
        },
        useId: function () {
          var e = be(),
            t = G.identifierPrefix;
          if (C) {
            var a = tt,
              l = et;
            ((a = (l & ~(1 << (32 - Ue(l) - 1))).toString(32) + a),
              (t = "_" + t + "R_" + a),
              (a = bn++),
              0 < a && (t += "H" + a.toString(32)),
              (t += "_"));
          } else ((a = _g++), (t = "_" + t + "r_" + a.toString(32) + "_"));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: xr,
        useFormState: es,
        useActionState: es,
        useOptimistic: function (e) {
          var t = be();
          t.memoizedState = t.baseState = e;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = a),
            (t = Sr.bind(null, O, !0, a)),
            (a.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: hr,
        useCacheRefresh: function () {
          return (be().memoizedState = Lg.bind(null, O));
        },
        useEffectEvent: function (e) {
          var t = be(),
            a = { impl: e };
          return (
            (t.memoizedState = a),
            function () {
              if ((H & 2) !== 0) throw Error(z(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      jr = {
        readContext: pe,
        use: Gn,
        useCallback: sd,
        useContext: pe,
        useEffect: br,
        useImperativeHandle: od,
        useInsertionEffect: ud,
        useLayoutEffect: cd,
        useMemo: fd,
        useReducer: Wi,
        useRef: id,
        useState: function () {
          return Wi(jt);
        },
        useDebugValue: vr,
        useDeferredValue: function (e, t) {
          var a = ee();
          return dd(a, Y.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Wi(jt)[0],
            t = ee().memoizedState;
          return [typeof e == "boolean" ? e : pi(e), t];
        },
        useSyncExternalStore: Kf,
        useId: hd,
        useHostTransitionStatus: xr,
        useFormState: ts,
        useActionState: ts,
        useOptimistic: function (e, t) {
          var a = ee();
          return If(a, Y, e, t);
        },
        useMemoCache: hr,
        useCacheRefresh: yd,
      };
    jr.useEffectEvent = nd;
    var Sd = {
      readContext: pe,
      use: Gn,
      useCallback: sd,
      useContext: pe,
      useEffect: br,
      useImperativeHandle: od,
      useInsertionEffect: ud,
      useLayoutEffect: cd,
      useMemo: fd,
      useReducer: Ou,
      useRef: id,
      useState: function () {
        return Ou(jt);
      },
      useDebugValue: vr,
      useDeferredValue: function (e, t) {
        var a = ee();
        return Y === null ? zr(a, e, t) : dd(a, Y.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ou(jt)[0],
          t = ee().memoizedState;
        return [typeof e == "boolean" ? e : pi(e), t];
      },
      useSyncExternalStore: Kf,
      useId: hd,
      useHostTransitionStatus: xr,
      useFormState: as,
      useActionState: as,
      useOptimistic: function (e, t) {
        var a = ee();
        return Y !== null
          ? If(a, Y, e, t)
          : ((a.baseState = e), [e, a.queue.dispatch]);
      },
      useMemoCache: hr,
      useCacheRefresh: yd,
    };
    Sd.useEffectEvent = nd;
    function Du(e, t, a, l) {
      ((t = e.memoizedState),
        (a = a(l, t)),
        (a = a == null ? t : K({}, t, a)),
        (e.memoizedState = a),
        e.lanes === 0 && (e.updateQueue.baseState = a));
    }
    var jc = {
      enqueueSetState: function (e, t, a) {
        e = e._reactInternals;
        var l = Ce(),
          i = Qt(l);
        ((i.payload = t),
          a != null && (i.callback = a),
          (t = Xt(e, i, l)),
          t !== null && (Ae(t, e, l), ql(t, e, l)));
      },
      enqueueReplaceState: function (e, t, a) {
        e = e._reactInternals;
        var l = Ce(),
          i = Qt(l);
        ((i.tag = 1),
          (i.payload = t),
          a != null && (i.callback = a),
          (t = Xt(e, i, l)),
          t !== null && (Ae(t, e, l), ql(t, e, l)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var a = Ce(),
          l = Qt(a);
        ((l.tag = 2),
          t != null && (l.callback = t),
          (t = Xt(e, l, a)),
          t !== null && (Ae(t, e, a), ql(t, e, a)));
      },
    };
    function is(e, t, a, l, i, n, u) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(l, n, u)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Wl(a, l) || !Wl(i, n)
            : !0
      );
    }
    function ns(e, t, a, l) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, l),
        t.state !== e && jc.enqueueReplaceState(t, t.state, null));
    }
    function ya(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var l in t) l !== "ref" && (a[l] = t[l]);
      }
      if ((e = e.defaultProps)) {
        a === t && (a = K({}, a));
        for (var i in e) a[i] === void 0 && (a[i] = e[i]);
      }
      return a;
    }
    function jd(e) {
      sn(e);
    }
    function Ad(e) {
      console.error(e);
    }
    function Ed(e) {
      sn(e);
    }
    function vn(e, t) {
      try {
        var a = e.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (l) {
        setTimeout(function () {
          throw l;
        });
      }
    }
    function us(e, t, a) {
      try {
        var l = e.onCaughtError;
        l(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (i) {
        setTimeout(function () {
          throw i;
        });
      }
    }
    function Ac(e, t, a) {
      return (
        (a = Qt(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          vn(e, t);
        }),
        a
      );
    }
    function wd(e) {
      return ((e = Qt(e)), (e.tag = 3), e);
    }
    function kd(e, t, a, l) {
      var i = a.type.getDerivedStateFromError;
      if (typeof i == "function") {
        var n = l.value;
        ((e.payload = function () {
          return i(n);
        }),
          (e.callback = function () {
            us(t, a, l);
          }));
      }
      var u = a.stateNode;
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (e.callback = function () {
          (us(t, a, l),
            typeof i != "function" &&
              (Zt === null ? (Zt = new Set([this])) : Zt.add(this)));
          var c = l.stack;
          this.componentDidCatch(l.value, {
            componentStack: c !== null ? c : "",
          });
        });
    }
    function Yg(e, t, a, l, i) {
      if (
        ((a.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
      ) {
        if (
          ((t = a.alternate),
          t !== null && fl(t, a, i, !0),
          (a = qe.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                Ve === null ? An() : a.alternate === null && P === 0 && (P = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = i),
                l === mn
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null ? (a.updateQueue = new Set([l])) : t.add(l),
                    Gu(e, l, i)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                l === mn
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([l]),
                        }),
                        (a.updateQueue = t))
                      : ((a = t.retryQueue),
                        a === null ? (t.retryQueue = new Set([l])) : a.add(l)),
                    Gu(e, l, i)),
                !1
              );
          }
          throw Error(z(435, a.tag));
        }
        return (Gu(e, l, i), An(), !1);
      }
      if (C)
        return (
          (t = qe.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              l !== fc && ((e = Error(z(422), { cause: l })), $l(Xe(e, a))))
            : (l !== fc && ((t = Error(z(423), { cause: l })), $l(Xe(t, a))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (l = Xe(l, a)),
              (i = Ac(e.stateNode, l, i)),
              Mu(e, i),
              P !== 4 && (P = 2)),
          !1
        );
      var n = Error(z(520), { cause: l });
      if (
        ((n = Xe(n, a)),
        Ql === null ? (Ql = [n]) : Ql.push(n),
        P !== 4 && (P = 2),
        t === null)
      )
        return !0;
      ((l = Xe(l, a)), (a = t));
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (e = i & -i),
              (a.lanes |= e),
              (e = Ac(a.stateNode, l, e)),
              Mu(a, e),
              !1
            );
          case 1:
            if (
              ((t = a.type),
              (n = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (n !== null &&
                    typeof n.componentDidCatch == "function" &&
                    (Zt === null || !Zt.has(n)))))
            )
              return (
                (a.flags |= 65536),
                (i &= -i),
                (a.lanes |= i),
                (i = wd(i)),
                kd(i, e, a, l),
                Mu(a, i),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var Ar = Error(z(461)),
      ie = !1;
    function se(e, t, a, l) {
      t.child = e === null ? Yf(t, null, a, l) : ga(t, e.child, a, l);
    }
    function cs(e, t, a, l, i) {
      a = a.render;
      var n = t.ref;
      if ("ref" in l) {
        var u = {};
        for (var c in l) c !== "ref" && (u[c] = l[c]);
      } else u = l;
      return (
        ma(t),
        (l = dr(e, t, a, u, n, i)),
        (c = pr()),
        e !== null && !ie
          ? (mr(e, t, i), At(e, t, i))
          : (C && c && ir(t), (t.flags |= 1), se(e, t, l, i), t.child)
      );
    }
    function rs(e, t, a, l, i) {
      if (e === null) {
        var n = a.type;
        return typeof n == "function" &&
          !lr(n) &&
          n.defaultProps === void 0 &&
          a.compare === null
          ? ((t.tag = 15), (t.type = n), Td(e, t, n, l, i))
          : ((e = Ki(a.type, null, l, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((n = e.child), !Er(e, i))) {
        var u = n.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Wl),
          a(u, l) && e.ref === t.ref)
        )
          return At(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = bt(n, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Td(e, t, a, l, i) {
      if (e !== null) {
        var n = e.memoizedProps;
        if (Wl(n, l) && e.ref === t.ref)
          if (((ie = !1), (t.pendingProps = l = n), Er(e, i)))
            (e.flags & 131072) !== 0 && (ie = !0);
          else return ((t.lanes = e.lanes), At(e, t, i));
      }
      return Ec(e, t, a, l, i);
    }
    function Md(e, t, a, l) {
      var i = l.children,
        n = e !== null ? e.memoizedState : null;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((n = n !== null ? n.baseLanes | a : a), e !== null)) {
            for (l = t.child = e.child, i = 0; l !== null; )
              ((i = i | l.lanes | l.childLanes), (l = l.sibling));
            l = i & ~n;
          } else ((l = 0), (t.child = null));
          return os(e, t, n, a, l);
        }
        if ((a & 536870912) !== 0)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Ji(t, n !== null ? n.cachePool : null),
            n !== null ? $o(t, n) : bc(),
            Xf(t));
        else
          return (
            (l = t.lanes = 536870912),
            os(e, t, n !== null ? n.baseLanes | a : a, a, l)
          );
      } else
        n !== null
          ? (Ji(t, n.cachePool), $o(t, n), Ut(t), (t.memoizedState = null))
          : (e !== null && Ji(t, null), bc(), Ut(t));
      return (se(e, t, i, a), t.child);
    }
    function Dl(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function os(e, t, a, l, i) {
      var n = cr();
      return (
        (n = n === null ? null : { parent: le._currentValue, pool: n }),
        (t.memoizedState = { baseLanes: a, cachePool: n }),
        e !== null && Ji(t, null),
        bc(),
        Xf(t),
        e !== null && fl(e, t, l, !0),
        (t.childLanes = i),
        null
      );
    }
    function $i(e, t) {
      return (
        (t = zn({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function ss(e, t, a) {
      return (
        ga(t, e.child, null, a),
        (e = $i(t, t.pendingProps)),
        (e.flags |= 2),
        Me(t),
        (t.memoizedState = null),
        e
      );
    }
    function Gg(e, t, a) {
      var l = t.pendingProps,
        i = (t.flags & 128) !== 0;
      if (((t.flags &= -129), e === null)) {
        if (C) {
          if (l.mode === "hidden")
            return ((e = $i(t, l)), (t.lanes = 536870912), Dl(null, e));
          if (
            (vc(t),
            (e = V)
              ? ((e = xp(e, Ze)),
                (e = e !== null && e.data === "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Ft !== null ? { id: et, overflow: tt } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Uf(e)),
                  (a.return = t),
                  (t.child = a),
                  (de = t),
                  (V = null)))
              : (e = null),
            e === null)
          )
            throw $t(t);
          return ((t.lanes = 536870912), null);
        }
        return $i(t, l);
      }
      var n = e.memoizedState;
      if (n !== null) {
        var u = n.dehydrated;
        if ((vc(t), i))
          if (t.flags & 256) ((t.flags &= -257), (t = ss(e, t, a)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(z(558));
        else if (
          (ie || fl(e, t, a, !1), (i = (a & e.childLanes) !== 0), ie || i)
        ) {
          if (
            ((l = G),
            l !== null && ((u = uf(l, a)), u !== 0 && u !== n.retryLane))
          )
            throw ((n.retryLane = u), xa(e, u), Ae(l, e, u), Ar);
          (An(), (t = ss(e, t, a)));
        } else
          ((e = n.treeContext),
            (V = Ke(u.nextSibling)),
            (de = t),
            (C = !0),
            (Gt = null),
            (Ze = !1),
            e !== null && Hf(t, e),
            (t = $i(t, l)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = bt(e.child, { mode: l.mode, children: l.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Pi(e, t) {
      var a = t.ref;
      if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(z(284));
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function Ec(e, t, a, l, i) {
      return (
        ma(t),
        (a = dr(e, t, a, l, void 0, i)),
        (l = pr()),
        e !== null && !ie
          ? (mr(e, t, i), At(e, t, i))
          : (C && l && ir(t), (t.flags |= 1), se(e, t, a, i), t.child)
      );
    }
    function fs(e, t, a, l, i, n) {
      return (
        ma(t),
        (t.updateQueue = null),
        (a = Vf(t, l, a, i)),
        Zf(e),
        (l = pr()),
        e !== null && !ie
          ? (mr(e, t, n), At(e, t, n))
          : (C && l && ir(t), (t.flags |= 1), se(e, t, a, n), t.child)
      );
    }
    function ds(e, t, a, l, i) {
      if ((ma(t), t.stateNode === null)) {
        var n = Ya,
          u = a.contextType;
        (typeof u == "object" && u !== null && (n = pe(u)),
          (n = new a(l, n)),
          (t.memoizedState =
            n.state !== null && n.state !== void 0 ? n.state : null),
          (n.updater = jc),
          (t.stateNode = n),
          (n._reactInternals = t),
          (n = t.stateNode),
          (n.props = l),
          (n.state = t.memoizedState),
          (n.refs = {}),
          or(t),
          (u = a.contextType),
          (n.context = typeof u == "object" && u !== null ? pe(u) : Ya),
          (n.state = t.memoizedState),
          (u = a.getDerivedStateFromProps),
          typeof u == "function" &&
            (Du(t, a, u, l), (n.state = t.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof n.getSnapshotBeforeUpdate == "function" ||
            (typeof n.UNSAFE_componentWillMount != "function" &&
              typeof n.componentWillMount != "function") ||
            ((u = n.state),
            typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" &&
              n.UNSAFE_componentWillMount(),
            u !== n.state && jc.enqueueReplaceState(n, n.state, null),
            Ll(t, l, n, i),
            Rl(),
            (n.state = t.memoizedState)),
          typeof n.componentDidMount == "function" && (t.flags |= 4194308),
          (l = !0));
      } else if (e === null) {
        n = t.stateNode;
        var c = t.memoizedProps,
          r = ya(a, c);
        n.props = r;
        var d = n.context,
          h = a.contextType;
        ((u = Ya), typeof h == "object" && h !== null && (u = pe(h)));
        var b = a.getDerivedStateFromProps;
        ((h =
          typeof b == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function"),
          (c = t.pendingProps !== c),
          h ||
            (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
              typeof n.componentWillReceiveProps != "function") ||
            ((c || d !== u) && ns(t, n, l, u)),
          (Dt = !1));
        var m = t.memoizedState;
        ((n.state = m),
          Ll(t, l, n, i),
          Rl(),
          (d = t.memoizedState),
          c || m !== d || Dt
            ? (typeof b == "function" &&
                (Du(t, a, b, l), (d = t.memoizedState)),
              (r = Dt || is(t, a, r, l, m, d, u))
                ? (h ||
                    (typeof n.UNSAFE_componentWillMount != "function" &&
                      typeof n.componentWillMount != "function") ||
                    (typeof n.componentWillMount == "function" &&
                      n.componentWillMount(),
                    typeof n.UNSAFE_componentWillMount == "function" &&
                      n.UNSAFE_componentWillMount()),
                  typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = l),
                  (t.memoizedState = d)),
              (n.props = l),
              (n.state = d),
              (n.context = u),
              (l = r))
            : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
              (l = !1)));
      } else {
        ((n = t.stateNode),
          hc(e, t),
          (u = t.memoizedProps),
          (h = ya(a, u)),
          (n.props = h),
          (b = t.pendingProps),
          (m = n.context),
          (d = a.contextType),
          (r = Ya),
          typeof d == "object" && d !== null && (r = pe(d)),
          (c = a.getDerivedStateFromProps),
          (d =
            typeof c == "function" ||
            typeof n.getSnapshotBeforeUpdate == "function") ||
            (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
              typeof n.componentWillReceiveProps != "function") ||
            ((u !== b || m !== r) && ns(t, n, l, r)),
          (Dt = !1),
          (m = t.memoizedState),
          (n.state = m),
          Ll(t, l, n, i),
          Rl());
        var g = t.memoizedState;
        u !== b ||
        m !== g ||
        Dt ||
        (e !== null && e.dependencies !== null && pn(e.dependencies))
          ? (typeof c == "function" && (Du(t, a, c, l), (g = t.memoizedState)),
            (h =
              Dt ||
              is(t, a, h, l, m, g, r) ||
              (e !== null && e.dependencies !== null && pn(e.dependencies)))
              ? (d ||
                  (typeof n.UNSAFE_componentWillUpdate != "function" &&
                    typeof n.componentWillUpdate != "function") ||
                  (typeof n.componentWillUpdate == "function" &&
                    n.componentWillUpdate(l, g, r),
                  typeof n.UNSAFE_componentWillUpdate == "function" &&
                    n.UNSAFE_componentWillUpdate(l, g, r)),
                typeof n.componentDidUpdate == "function" && (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof n.componentDidUpdate != "function" ||
                  (u === e.memoizedProps && m === e.memoizedState) ||
                  (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate != "function" ||
                  (u === e.memoizedProps && m === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = l),
                (t.memoizedState = g)),
            (n.props = l),
            (n.state = g),
            (n.context = r),
            (l = h))
          : (typeof n.componentDidUpdate != "function" ||
              (u === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" ||
              (u === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (l = !1));
      }
      return (
        (n = l),
        Pi(e, t),
        (l = (t.flags & 128) !== 0),
        n || l
          ? ((n = t.stateNode),
            (a =
              l && typeof a.getDerivedStateFromError != "function"
                ? null
                : n.render()),
            (t.flags |= 1),
            e !== null && l
              ? ((t.child = ga(t, e.child, null, i)),
                (t.child = ga(t, null, a, i)))
              : se(e, t, a, i),
            (t.memoizedState = n.state),
            (e = t.child))
          : (e = At(e, t, i)),
        e
      );
    }
    function ps(e, t, a, l) {
      return (pa(), (t.flags |= 256), se(e, t, a, l), t.child);
    }
    var Nu = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function _u(e) {
      return { baseLanes: e, cachePool: Rf() };
    }
    function Uu(e, t, a) {
      return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= De), e);
    }
    function Od(e, t, a) {
      var l = t.pendingProps,
        i = !1,
        n = (t.flags & 128) !== 0,
        u;
      if (
        ((u = n) ||
          (u =
            e !== null && e.memoizedState === null
              ? !1
              : (I.current & 2) !== 0),
        u && ((i = !0), (t.flags &= -129)),
        (u = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (C) {
          if (
            (i ? _t(t) : Ut(t),
            (e = V)
              ? ((e = xp(e, Ze)),
                (e = e !== null && e.data !== "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Ft !== null ? { id: et, overflow: tt } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Uf(e)),
                  (a.return = t),
                  (t.child = a),
                  (de = t),
                  (V = null)))
              : (e = null),
            e === null)
          )
            throw $t(t);
          return (Lc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = l.children;
        return (
          (l = l.fallback),
          i
            ? (Ut(t),
              (i = t.mode),
              (c = zn({ mode: "hidden", children: c }, i)),
              (l = oa(l, i, a, null)),
              (c.return = t),
              (l.return = t),
              (c.sibling = l),
              (t.child = c),
              (l = t.child),
              (l.memoizedState = _u(a)),
              (l.childLanes = Uu(e, u, a)),
              (t.memoizedState = Nu),
              Dl(null, l))
            : (_t(t), wc(t, c))
        );
      }
      var r = e.memoizedState;
      if (r !== null && ((c = r.dehydrated), c !== null)) {
        if (n)
          t.flags & 256
            ? (_t(t), (t.flags &= -257), (t = Cu(e, t, a)))
            : t.memoizedState !== null
              ? (Ut(t), (t.child = e.child), (t.flags |= 128), (t = null))
              : (Ut(t),
                (c = l.fallback),
                (i = t.mode),
                (l = zn({ mode: "visible", children: l.children }, i)),
                (c = oa(c, i, a, null)),
                (c.flags |= 2),
                (l.return = t),
                (c.return = t),
                (l.sibling = c),
                (t.child = l),
                ga(t, e.child, null, a),
                (l = t.child),
                (l.memoizedState = _u(a)),
                (l.childLanes = Uu(e, u, a)),
                (t.memoizedState = Nu),
                (t = Dl(null, l)));
        else if ((_t(t), Lc(c))) {
          if (((u = c.nextSibling && c.nextSibling.dataset), u)) var d = u.dgst;
          ((u = d),
            (l = Error(z(419))),
            (l.stack = ""),
            (l.digest = u),
            $l({ value: l, source: null, stack: null }),
            (t = Cu(e, t, a)));
        } else if (
          (ie || fl(e, t, a, !1), (u = (a & e.childLanes) !== 0), ie || u)
        ) {
          if (
            ((u = G),
            u !== null && ((l = uf(u, a)), l !== 0 && l !== r.retryLane))
          )
            throw ((r.retryLane = l), xa(e, l), Ae(u, e, l), Ar);
          (Rc(c) || An(), (t = Cu(e, t, a)));
        } else
          Rc(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = r.treeContext),
              (V = Ke(c.nextSibling)),
              (de = t),
              (C = !0),
              (Gt = null),
              (Ze = !1),
              e !== null && Hf(t, e),
              (t = wc(t, l.children)),
              (t.flags |= 4096));
        return t;
      }
      return i
        ? (Ut(t),
          (c = l.fallback),
          (i = t.mode),
          (r = e.child),
          (d = r.sibling),
          (l = bt(r, { mode: "hidden", children: l.children })),
          (l.subtreeFlags = r.subtreeFlags & 65011712),
          d !== null
            ? (c = bt(d, c))
            : ((c = oa(c, i, a, null)), (c.flags |= 2)),
          (c.return = t),
          (l.return = t),
          (l.sibling = c),
          (t.child = l),
          Dl(null, l),
          (l = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = _u(a))
            : ((i = c.cachePool),
              i !== null
                ? ((r = le._currentValue),
                  (i = i.parent !== r ? { parent: r, pool: r } : i))
                : (i = Rf()),
              (c = { baseLanes: c.baseLanes | a, cachePool: i })),
          (l.memoizedState = c),
          (l.childLanes = Uu(e, u, a)),
          (t.memoizedState = Nu),
          Dl(e.child, l))
        : (_t(t),
          (a = e.child),
          (e = a.sibling),
          (a = bt(a, { mode: "visible", children: l.children })),
          (a.return = t),
          (a.sibling = null),
          e !== null &&
            ((u = t.deletions),
            u === null ? ((t.deletions = [e]), (t.flags |= 16)) : u.push(e)),
          (t.child = a),
          (t.memoizedState = null),
          a);
    }
    function wc(e, t) {
      return (
        (t = zn({ mode: "visible", children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function zn(e, t) {
      return ((e = Oe(22, e, null, t)), (e.lanes = 0), e);
    }
    function Cu(e, t, a) {
      return (
        ga(t, e.child, null, a),
        (e = wc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function ms(e, t, a) {
      e.lanes |= t;
      var l = e.alternate;
      (l !== null && (l.lanes |= t), pc(e.return, t, a));
    }
    function Hu(e, t, a, l, i, n) {
      var u = e.memoizedState;
      u === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: a,
            tailMode: i,
            treeForkCount: n,
          })
        : ((u.isBackwards = t),
          (u.rendering = null),
          (u.renderingStartTime = 0),
          (u.last = l),
          (u.tail = a),
          (u.tailMode = i),
          (u.treeForkCount = n));
    }
    function Dd(e, t, a) {
      var l = t.pendingProps,
        i = l.revealOrder,
        n = l.tail;
      l = l.children;
      var u = I.current,
        c = (u & 2) !== 0;
      if (
        (c ? ((u = (u & 1) | 2), (t.flags |= 128)) : (u &= 1),
        Q(I, u),
        se(e, t, l, a),
        (l = C ? Fl : 0),
        !c && e !== null && (e.flags & 128) !== 0)
      )
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && ms(e, a, t);
          else if (e.tag === 19) ms(e, a, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case "forwards":
          for (a = t.child, i = null; a !== null; )
            ((e = a.alternate),
              e !== null && hn(e) === null && (i = a),
              (a = a.sibling));
          ((a = i),
            a === null
              ? ((i = t.child), (t.child = null))
              : ((i = a.sibling), (a.sibling = null)),
            Hu(t, !1, i, a, n, l));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && hn(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = a), (a = i), (i = e));
          }
          Hu(t, !0, a, null, n, l);
          break;
        case "together":
          Hu(t, !1, null, null, void 0, l);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function At(e, t, a) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (It |= t.lanes),
        (a & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((fl(e, t, a, !1), (a & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(z(153));
      if (t.child !== null) {
        for (
          e = t.child, a = bt(e, e.pendingProps), t.child = a, a.return = t;
          e.sibling !== null;

        )
          ((e = e.sibling),
            (a = a.sibling = bt(e, e.pendingProps)),
            (a.return = t));
        a.sibling = null;
      }
      return t.child;
    }
    function Er(e, t) {
      return (e.lanes & t) !== 0
        ? !0
        : ((e = e.dependencies), !!(e !== null && pn(e)));
    }
    function Qg(e, t, a) {
      switch (t.tag) {
        case 3:
          (un(t, t.stateNode.containerInfo),
            Nt(t, le, e.memoizedState.cache),
            pa());
          break;
        case 27:
        case 5:
          ec(t);
          break;
        case 4:
          un(t, t.stateNode.containerInfo);
          break;
        case 10:
          Nt(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), vc(t), null);
          break;
        case 13:
          var l = t.memoizedState;
          if (l !== null)
            return l.dehydrated !== null
              ? (_t(t), (t.flags |= 128), null)
              : (a & t.child.childLanes) !== 0
                ? Od(e, t, a)
                : (_t(t), (e = At(e, t, a)), e !== null ? e.sibling : null);
          _t(t);
          break;
        case 19:
          var i = (e.flags & 128) !== 0;
          if (
            ((l = (a & t.childLanes) !== 0),
            l || (fl(e, t, a, !1), (l = (a & t.childLanes) !== 0)),
            i)
          ) {
            if (l) return Dd(e, t, a);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Q(I, I.current),
            l)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Md(e, t, a, t.pendingProps));
        case 24:
          Nt(t, le, e.memoizedState.cache);
      }
      return At(e, t, a);
    }
    function Nd(e, t, a) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) ie = !0;
        else {
          if (!Er(e, a) && (t.flags & 128) === 0)
            return ((ie = !1), Qg(e, t, a));
          ie = (e.flags & 131072) !== 0;
        }
      else ((ie = !1), C && (t.flags & 1048576) !== 0 && Cf(t, Fl, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var l = t.pendingProps;
            if (((e = ua(t.elementType)), (t.type = e), typeof e == "function"))
              lr(e)
                ? ((l = ya(e, l)), (t.tag = 1), (t = ds(null, t, e, l, a)))
                : ((t.tag = 0), (t = Ec(null, t, e, l, a)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === Qc) {
                  ((t.tag = 11), (t = cs(null, t, e, l, a)));
                  break e;
                } else if (i === Xc) {
                  ((t.tag = 14), (t = rs(null, t, e, l, a)));
                  break e;
                }
              }
              throw ((t = Pu(e) || e), Error(z(306, t, "")));
            }
          }
          return t;
        case 0:
          return Ec(e, t, t.type, t.pendingProps, a);
        case 1:
          return ((l = t.type), (i = ya(l, t.pendingProps)), ds(e, t, l, i, a));
        case 3:
          e: {
            if ((un(t, t.stateNode.containerInfo), e === null))
              throw Error(z(387));
            l = t.pendingProps;
            var n = t.memoizedState;
            ((i = n.element), hc(e, t), Ll(t, l, null, a));
            var u = t.memoizedState;
            if (
              ((l = u.cache),
              Nt(t, le, l),
              l !== n.cache && mc(t, [le], a, !0),
              Rl(),
              (l = u.element),
              n.isDehydrated)
            )
              if (
                ((n = { element: l, isDehydrated: !1, cache: u.cache }),
                (t.updateQueue.baseState = n),
                (t.memoizedState = n),
                t.flags & 256)
              ) {
                t = ps(e, t, l, a);
                break e;
              } else if (l !== i) {
                ((i = Xe(Error(z(424)), t)), $l(i), (t = ps(e, t, l, a)));
                break e;
              } else
                for (
                  e = t.stateNode.containerInfo,
                    e.nodeType === 9
                      ? (e = e.body)
                      : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                    V = Ke(e.firstChild),
                    de = t,
                    C = !0,
                    Gt = null,
                    Ze = !0,
                    a = Yf(t, null, l, a),
                    t.child = a;
                  a;

                )
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            else {
              if ((pa(), l === i)) {
                t = At(e, t, a);
                break e;
              }
              se(e, t, l, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Pi(e, t),
            e === null
              ? (a = Hs(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = a)
                : C ||
                  ((a = t.type),
                  (e = t.pendingProps),
                  (l = Tn(Yt.current).createElement(a)),
                  (l[fe] = t),
                  (l[Ee] = e),
                  me(l, a, e),
                  re(l),
                  (t.stateNode = l))
              : (t.memoizedState = Hs(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            ec(t),
            e === null &&
              C &&
              ((l = t.stateNode = Sp(t.type, t.pendingProps, Yt.current)),
              (de = t),
              (Ze = !0),
              (i = V),
              ta(t.type) ? ((Bc = i), (V = Ke(l.firstChild))) : (V = i)),
            se(e, t, t.pendingProps.children, a),
            Pi(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              C &&
              ((i = l = V) &&
                ((l = yh(l, t.type, t.pendingProps, Ze)),
                l !== null
                  ? ((t.stateNode = l),
                    (de = t),
                    (V = Ke(l.firstChild)),
                    (Ze = !1),
                    (i = !0))
                  : (i = !1)),
              i || $t(t)),
            ec(t),
            (i = t.type),
            (n = t.pendingProps),
            (u = e !== null ? e.memoizedProps : null),
            (l = n.children),
            Hc(i, n) ? (l = null) : u !== null && Hc(i, u) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = dr(e, t, Ug, null, null, a)), (li._currentValue = i)),
            Pi(e, t),
            se(e, t, l, a),
            t.child
          );
        case 6:
          return (
            e === null &&
              C &&
              ((e = a = V) &&
                ((a = bh(a, t.pendingProps, Ze)),
                a !== null
                  ? ((t.stateNode = a), (de = t), (V = null), (e = !0))
                  : (e = !1)),
              e || $t(t)),
            null
          );
        case 13:
          return Od(e, t, a);
        case 4:
          return (
            un(t, t.stateNode.containerInfo),
            (l = t.pendingProps),
            e === null ? (t.child = ga(t, null, l, a)) : se(e, t, l, a),
            t.child
          );
        case 11:
          return cs(e, t, t.type, t.pendingProps, a);
        case 7:
          return (se(e, t, t.pendingProps, a), t.child);
        case 8:
          return (se(e, t, t.pendingProps.children, a), t.child);
        case 12:
          return (se(e, t, t.pendingProps.children, a), t.child);
        case 10:
          return (
            (l = t.pendingProps),
            Nt(t, t.type, l.value),
            se(e, t, l.children, a),
            t.child
          );
        case 9:
          return (
            (i = t.type._context),
            (l = t.pendingProps.children),
            ma(t),
            (i = pe(i)),
            (l = l(i)),
            (t.flags |= 1),
            se(e, t, l, a),
            t.child
          );
        case 14:
          return rs(e, t, t.type, t.pendingProps, a);
        case 15:
          return Td(e, t, t.type, t.pendingProps, a);
        case 19:
          return Dd(e, t, a);
        case 31:
          return Gg(e, t, a);
        case 22:
          return Md(e, t, a, t.pendingProps);
        case 24:
          return (
            ma(t),
            (l = pe(le)),
            e === null
              ? ((i = cr()),
                i === null &&
                  ((i = G),
                  (n = ur()),
                  (i.pooledCache = n),
                  n.refCount++,
                  n !== null && (i.pooledCacheLanes |= a),
                  (i = n)),
                (t.memoizedState = { parent: l, cache: i }),
                or(t),
                Nt(t, le, i))
              : ((e.lanes & a) !== 0 && (hc(e, t), Ll(t, null, null, a), Rl()),
                (i = e.memoizedState),
                (n = t.memoizedState),
                i.parent !== l
                  ? ((i = { parent: l, cache: l }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    Nt(t, le, l))
                  : ((l = n.cache),
                    Nt(t, le, l),
                    l !== i.cache && mc(t, [le], a, !0))),
            se(e, t, t.pendingProps.children, a),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(z(156, t.tag));
    }
    function ot(e) {
      e.flags |= 4;
    }
    function qu(e, t, a, l, i) {
      if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (ap()) e.flags |= 8192;
          else throw ((fa = mn), rr);
      } else e.flags &= -16777217;
    }
    function gs(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ep(t)))
        if (ap()) e.flags |= 8192;
        else throw ((fa = mn), rr);
    }
    function Hi(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag !== 22 ? af() : 536870912), (e.lanes |= t), (il |= t)));
    }
    function Al(e, t) {
      if (!C)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var a = null; t !== null; )
              (t.alternate !== null && (a = t), (t = t.sibling));
            a === null ? (e.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = e.tail;
            for (var l = null; a !== null; )
              (a.alternate !== null && (l = a), (a = a.sibling));
            l === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (l.sibling = null);
        }
    }
    function Z(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        a = 0,
        l = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((a |= i.lanes | i.childLanes),
            (l |= i.subtreeFlags & 65011712),
            (l |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((a |= i.lanes | i.childLanes),
            (l |= i.subtreeFlags),
            (l |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= l), (e.childLanes = a), t);
    }
    function Xg(e, t, a) {
      var l = t.pendingProps;
      switch ((nr(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Z(t), null);
        case 1:
          return (Z(t), null);
        case 3:
          return (
            (a = t.stateNode),
            (l = null),
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            vt(le),
            Pa(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (e === null || e.child === null) &&
              (Ma(t)
                ? ot(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), Tu())),
            Z(t),
            null
          );
        case 26:
          var i = t.type,
            n = t.memoizedState;
          return (
            e === null
              ? (ot(t),
                n !== null ? (Z(t), gs(t, n)) : (Z(t), qu(t, i, null, l, a)))
              : n
                ? n !== e.memoizedState
                  ? (ot(t), Z(t), gs(t, n))
                  : (Z(t), (t.flags &= -16777217))
                : ((e = e.memoizedProps),
                  e !== l && ot(t),
                  Z(t),
                  qu(t, i, e, l, a)),
            null
          );
        case 27:
          if (
            (cn(t),
            (a = Yt.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== l && ot(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(z(166));
              return (Z(t), null);
            }
            ((e = lt.current),
              Ma(t) ? Xo(t, e) : ((e = Sp(i, l, a)), (t.stateNode = e), ot(t)));
          }
          return (Z(t), null);
        case 5:
          if ((cn(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== l && ot(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(z(166));
              return (Z(t), null);
            }
            if (((n = lt.current), Ma(t))) Xo(t, n);
            else {
              var u = Tn(Yt.current);
              switch (n) {
                case 1:
                  n = u.createElementNS("http://www.w3.org/2000/svg", i);
                  break;
                case 2:
                  n = u.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case "svg":
                      n = u.createElementNS("http://www.w3.org/2000/svg", i);
                      break;
                    case "math":
                      n = u.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        i,
                      );
                      break;
                    case "script":
                      ((n = u.createElement("div")),
                        (n.innerHTML = "<script><\/script>"),
                        (n = n.removeChild(n.firstChild)));
                      break;
                    case "select":
                      ((n =
                        typeof l.is == "string"
                          ? u.createElement("select", { is: l.is })
                          : u.createElement("select")),
                        l.multiple
                          ? (n.multiple = !0)
                          : l.size && (n.size = l.size));
                      break;
                    default:
                      n =
                        typeof l.is == "string"
                          ? u.createElement(i, { is: l.is })
                          : u.createElement(i);
                  }
              }
              ((n[fe] = t), (n[Ee] = l));
              e: for (u = t.child; u !== null; ) {
                if (u.tag === 5 || u.tag === 6) n.appendChild(u.stateNode);
                else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                  ((u.child.return = u), (u = u.child));
                  continue;
                }
                if (u === t) break e;
                for (; u.sibling === null; ) {
                  if (u.return === null || u.return === t) break e;
                  u = u.return;
                }
                ((u.sibling.return = u.return), (u = u.sibling));
              }
              t.stateNode = n;
              e: switch ((me(n, i, l), i)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = !0;
                  break e;
                default:
                  l = !1;
              }
              l && ot(t);
            }
          }
          return (
            Z(t),
            qu(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              a,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== l && ot(t);
          else {
            if (typeof l != "string" && t.stateNode === null)
              throw Error(z(166));
            if (((e = Yt.current), Ma(t))) {
              if (
                ((e = t.stateNode),
                (a = t.memoizedProps),
                (l = null),
                (i = de),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    l = i.memoizedProps;
                }
              ((e[fe] = t),
                (e = !!(
                  e.nodeValue === a ||
                  (l !== null && l.suppressHydrationWarning === !0) ||
                  bp(e.nodeValue, a)
                )),
                e || $t(t, !0));
            } else
              ((e = Tn(e).createTextNode(l)), (e[fe] = t), (t.stateNode = e));
          }
          return (Z(t), null);
        case 31:
          if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((l = Ma(t)), a !== null)) {
              if (e === null) {
                if (!l) throw Error(z(318));
                if (
                  ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
                )
                  throw Error(z(557));
                e[fe] = t;
              } else
                (pa(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Z(t), (e = !1));
            } else
              ((a = Tu()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (e = !0));
            if (!e) return t.flags & 256 ? (Me(t), t) : (Me(t), null);
            if ((t.flags & 128) !== 0) throw Error(z(558));
          }
          return (Z(t), null);
        case 13:
          if (
            ((l = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = Ma(t)), l !== null && l.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(z(318));
                if (
                  ((i = t.memoizedState),
                  (i = i !== null ? i.dehydrated : null),
                  !i)
                )
                  throw Error(z(317));
                i[fe] = t;
              } else
                (pa(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Z(t), (i = !1));
            } else
              ((i = Tu()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (Me(t), t) : (Me(t), null);
          }
          return (
            Me(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = a), t)
              : ((a = l !== null),
                (e = e !== null && e.memoizedState !== null),
                a &&
                  ((l = t.child),
                  (i = null),
                  l.alternate !== null &&
                    l.alternate.memoizedState !== null &&
                    l.alternate.memoizedState.cachePool !== null &&
                    (i = l.alternate.memoizedState.cachePool.pool),
                  (n = null),
                  l.memoizedState !== null &&
                    l.memoizedState.cachePool !== null &&
                    (n = l.memoizedState.cachePool.pool),
                  n !== i && (l.flags |= 2048)),
                a !== e && a && (t.child.flags |= 8192),
                Hi(t, t.updateQueue),
                Z(t),
                null)
          );
        case 4:
          return (
            Pa(),
            e === null && Nr(t.stateNode.containerInfo),
            Z(t),
            null
          );
        case 10:
          return (vt(t.type), Z(t), null);
        case 19:
          if ((oe(I), (l = t.memoizedState), l === null)) return (Z(t), null);
          if (((i = (t.flags & 128) !== 0), (n = l.rendering), n === null))
            if (i) Al(l, !1);
            else {
              if (P !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null; ) {
                  if (((n = hn(e)), n !== null)) {
                    for (
                      t.flags |= 128,
                        Al(l, !1),
                        e = n.updateQueue,
                        t.updateQueue = e,
                        Hi(t, e),
                        t.subtreeFlags = 0,
                        e = a,
                        a = t.child;
                      a !== null;

                    )
                      (_f(a, e), (a = a.sibling));
                    return (
                      Q(I, (I.current & 1) | 2),
                      C && pt(t, l.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              l.tail !== null &&
                Ne() > Sn &&
                ((t.flags |= 128), (i = !0), Al(l, !1), (t.lanes = 4194304));
            }
          else {
            if (!i)
              if (((e = hn(n)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Hi(t, e),
                  Al(l, !0),
                  l.tail === null &&
                    l.tailMode === "hidden" &&
                    !n.alternate &&
                    !C)
                )
                  return (Z(t), null);
              } else
                2 * Ne() - l.renderingStartTime > Sn &&
                  a !== 536870912 &&
                  ((t.flags |= 128), (i = !0), Al(l, !1), (t.lanes = 4194304));
            l.isBackwards
              ? ((n.sibling = t.child), (t.child = n))
              : ((e = l.last),
                e !== null ? (e.sibling = n) : (t.child = n),
                (l.last = n));
          }
          return l.tail !== null
            ? ((e = l.tail),
              (l.rendering = e),
              (l.tail = e.sibling),
              (l.renderingStartTime = Ne()),
              (e.sibling = null),
              (a = I.current),
              Q(I, i ? (a & 1) | 2 : a & 1),
              C && pt(t, l.treeForkCount),
              e)
            : (Z(t), null);
        case 22:
        case 23:
          return (
            Me(t),
            sr(),
            (l = t.memoizedState !== null),
            e !== null
              ? (e.memoizedState !== null) !== l && (t.flags |= 8192)
              : l && (t.flags |= 8192),
            l
              ? (a & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (Z(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Z(t),
            (a = t.updateQueue),
            a !== null && Hi(t, a.retryQueue),
            (a = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (a = e.memoizedState.cachePool.pool),
            (l = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (l = t.memoizedState.cachePool.pool),
            l !== a && (t.flags |= 2048),
            e !== null && oe(sa),
            null
          );
        case 24:
          return (
            (a = null),
            e !== null && (a = e.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            vt(le),
            Z(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(z(156, t.tag));
    }
    function Zg(e, t) {
      switch ((nr(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            vt(le),
            Pa(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (cn(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Me(t), t.alternate === null)) throw Error(z(340));
            pa();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Me(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(z(340));
            pa();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (oe(I), null);
        case 4:
          return (Pa(), null);
        case 10:
          return (vt(t.type), null);
        case 22:
        case 23:
          return (
            Me(t),
            sr(),
            e !== null && oe(sa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (vt(le), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function _d(e, t) {
      switch ((nr(t), t.tag)) {
        case 3:
          (vt(le), Pa());
          break;
        case 26:
        case 27:
        case 5:
          cn(t);
          break;
        case 4:
          Pa();
          break;
        case 31:
          t.memoizedState !== null && Me(t);
          break;
        case 13:
          Me(t);
          break;
        case 19:
          oe(I);
          break;
        case 10:
          vt(t.type);
          break;
        case 22:
        case 23:
          (Me(t), sr(), e !== null && oe(sa));
          break;
        case 24:
          vt(le);
      }
    }
    function mi(e, t) {
      try {
        var a = t.updateQueue,
          l = a !== null ? a.lastEffect : null;
        if (l !== null) {
          var i = l.next;
          a = i;
          do {
            if ((a.tag & e) === e) {
              l = void 0;
              var n = a.create,
                u = a.inst;
              ((l = n()), (u.destroy = l));
            }
            a = a.next;
          } while (a !== i);
        }
      } catch (c) {
        L(t, t.return, c);
      }
    }
    function Pt(e, t, a) {
      try {
        var l = t.updateQueue,
          i = l !== null ? l.lastEffect : null;
        if (i !== null) {
          var n = i.next;
          l = n;
          do {
            if ((l.tag & e) === e) {
              var u = l.inst,
                c = u.destroy;
              if (c !== void 0) {
                ((u.destroy = void 0), (i = t));
                var r = a,
                  d = c;
                try {
                  d();
                } catch (h) {
                  L(i, r, h);
                }
              }
            }
            l = l.next;
          } while (l !== n);
        }
      } catch (h) {
        L(t, t.return, h);
      }
    }
    function Ud(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        try {
          Qf(t, a);
        } catch (l) {
          L(e, e.return, l);
        }
      }
    }
    function Cd(e, t, a) {
      ((a.props = ya(e.type, e.memoizedProps)), (a.state = e.memoizedState));
      try {
        a.componentWillUnmount();
      } catch (l) {
        L(e, t, l);
      }
    }
    function Yl(e, t) {
      try {
        var a = e.ref;
        if (a !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var l = e.stateNode;
              break;
            case 30:
              l = e.stateNode;
              break;
            default:
              l = e.stateNode;
          }
          typeof a == "function" ? (e.refCleanup = a(l)) : (a.current = l);
        }
      } catch (i) {
        L(e, t, i);
      }
    }
    function at(e, t) {
      var a = e.ref,
        l = e.refCleanup;
      if (a !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (i) {
            L(e, t, i);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (i) {
            L(e, t, i);
          }
        else a.current = null;
    }
    function Hd(e) {
      var t = e.type,
        a = e.memoizedProps,
        l = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && l.focus();
            break e;
          case "img":
            a.src ? (l.src = a.src) : a.srcSet && (l.srcset = a.srcSet);
        }
      } catch (i) {
        L(e, e.return, i);
      }
    }
    function Ru(e, t, a) {
      try {
        var l = e.stateNode;
        (fh(l, e.type, a, t), (l[Ee] = t));
      } catch (i) {
        L(e, e.return, i);
      }
    }
    function qd(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && ta(e.type)) ||
        e.tag === 4
      );
    }
    function Lu(e) {
      e: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || qd(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

        ) {
          if (
            (e.tag === 27 && ta(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function kc(e, t, a) {
      var l = e.tag;
      if (l === 5 || l === 6)
        ((e = e.stateNode),
          t
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a
              ).insertBefore(e, t)
            : ((t =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              t.appendChild(e),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = ht)));
      else if (
        l !== 4 &&
        (l === 27 && ta(e.type) && ((a = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (kc(e, t, a), e = e.sibling; e !== null; )
          (kc(e, t, a), (e = e.sibling));
    }
    function xn(e, t, a) {
      var l = e.tag;
      if (l === 5 || l === 6)
        ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
      else if (
        l !== 4 &&
        (l === 27 && ta(e.type) && (a = e.stateNode), (e = e.child), e !== null)
      )
        for (xn(e, t, a), e = e.sibling; e !== null; )
          (xn(e, t, a), (e = e.sibling));
    }
    function Rd(e) {
      var t = e.stateNode,
        a = e.memoizedProps;
      try {
        for (var l = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        (me(t, l, a), (t[fe] = e), (t[Ee] = a));
      } catch (n) {
        L(e, e.return, n);
      }
    }
    var mt = !1,
      ae = !1,
      Bu = !1,
      hs = typeof WeakSet == "function" ? WeakSet : Set,
      ce = null;
    function Vg(e, t) {
      if (((e = e.containerInfo), (Uc = Nn), (e = Ef(e)), er(e))) {
        if ("selectionStart" in e)
          var a = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            a = ((a = e.ownerDocument) && a.defaultView) || window;
            var l = a.getSelection && a.getSelection();
            if (l && l.rangeCount !== 0) {
              a = l.anchorNode;
              var i = l.anchorOffset,
                n = l.focusNode;
              l = l.focusOffset;
              try {
                (a.nodeType, n.nodeType);
              } catch {
                a = null;
                break e;
              }
              var u = 0,
                c = -1,
                r = -1,
                d = 0,
                h = 0,
                b = e,
                m = null;
              t: for (;;) {
                for (
                  var g;
                  b !== a || (i !== 0 && b.nodeType !== 3) || (c = u + i),
                    b !== n || (l !== 0 && b.nodeType !== 3) || (r = u + l),
                    b.nodeType === 3 && (u += b.nodeValue.length),
                    (g = b.firstChild) !== null;

                )
                  ((m = b), (b = g));
                for (;;) {
                  if (b === e) break t;
                  if (
                    (m === a && ++d === i && (c = u),
                    m === n && ++h === l && (r = u),
                    (g = b.nextSibling) !== null)
                  )
                    break;
                  ((b = m), (m = b.parentNode));
                }
                b = g;
              }
              a = c === -1 || r === -1 ? null : { start: c, end: r };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        Cc = { focusedElem: e, selectionRange: a }, Nn = !1, ce = t;
        ce !== null;

      )
        if (
          ((t = ce), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
        )
          ((e.return = t), (ce = e));
        else
          for (; ce !== null; ) {
            switch (((t = ce), (n = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  (e & 4) !== 0 &&
                  ((e = t.updateQueue),
                  (e = e !== null ? e.events : null),
                  e !== null)
                )
                  for (a = 0; a < e.length; a++)
                    ((i = e[a]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((e & 1024) !== 0 && n !== null) {
                  ((e = void 0),
                    (a = t),
                    (i = n.memoizedProps),
                    (n = n.memoizedState),
                    (l = a.stateNode));
                  try {
                    var A = ya(a.type, i);
                    ((e = l.getSnapshotBeforeUpdate(A, n)),
                      (l.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (x) {
                    L(a, a.return, x);
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (
                    ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                  )
                    qc(e);
                  else if (a === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        qc(e);
                        break;
                      default:
                        e.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((e & 1024) !== 0) throw Error(z(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (ce = e));
              break;
            }
            ce = t.return;
          }
    }
    function Ld(e, t, a) {
      var l = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (ft(e, a), l & 4 && mi(5, a));
          break;
        case 1:
          if ((ft(e, a), l & 4))
            if (((e = a.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (u) {
                L(a, a.return, u);
              }
            else {
              var i = ya(a.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (u) {
                L(a, a.return, u);
              }
            }
          (l & 64 && Ud(a), l & 512 && Yl(a, a.return));
          break;
        case 3:
          if ((ft(e, a), l & 64 && ((e = a.updateQueue), e !== null))) {
            if (((t = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  t = a.child.stateNode;
                  break;
                case 1:
                  t = a.child.stateNode;
              }
            try {
              Qf(e, t);
            } catch (u) {
              L(a, a.return, u);
            }
          }
          break;
        case 27:
          t === null && l & 4 && Rd(a);
        case 26:
        case 5:
          (ft(e, a), t === null && l & 4 && Hd(a), l & 512 && Yl(a, a.return));
          break;
        case 12:
          ft(e, a);
          break;
        case 31:
          (ft(e, a), l & 4 && Gd(e, a));
          break;
        case 13:
          (ft(e, a),
            l & 4 && Qd(e, a),
            l & 64 &&
              ((e = a.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((a = th.bind(null, a)), vh(e, a)))));
          break;
        case 22:
          if (((l = a.memoizedState !== null || mt), !l)) {
            ((t = (t !== null && t.memoizedState !== null) || ae), (i = mt));
            var n = ae;
            ((mt = l),
              (ae = t) && !n
                ? dt(e, a, (a.subtreeFlags & 8772) !== 0)
                : ft(e, a),
              (mt = i),
              (ae = n));
          }
          break;
        case 30:
          break;
        default:
          ft(e, a);
      }
    }
    function Bd(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Bd(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Jc(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var F = null,
      Se = !1;
    function st(e, t, a) {
      for (a = a.child; a !== null; ) (Yd(e, t, a), (a = a.sibling));
    }
    function Yd(e, t, a) {
      if (_e && typeof _e.onCommitFiberUnmount == "function")
        try {
          _e.onCommitFiberUnmount(ci, a);
        } catch {}
      switch (a.tag) {
        case 26:
          (ae || at(a, t),
            st(e, t, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                ((a = a.stateNode), a.parentNode.removeChild(a)));
          break;
        case 27:
          ae || at(a, t);
          var l = F,
            i = Se;
          (ta(a.type) && ((F = a.stateNode), (Se = !1)),
            st(e, t, a),
            Zl(a.stateNode),
            (F = l),
            (Se = i));
          break;
        case 5:
          ae || at(a, t);
        case 6:
          if (
            ((l = F),
            (i = Se),
            (F = null),
            st(e, t, a),
            (F = l),
            (Se = i),
            F !== null)
          )
            if (Se)
              try {
                (F.nodeType === 9
                  ? F.body
                  : F.nodeName === "HTML"
                    ? F.ownerDocument.body
                    : F
                ).removeChild(a.stateNode);
              } catch (n) {
                L(a, t, n);
              }
            else
              try {
                F.removeChild(a.stateNode);
              } catch (n) {
                L(a, t, n);
              }
          break;
        case 18:
          F !== null &&
            (Se
              ? ((e = F),
                Ds(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === "HTML"
                      ? e.ownerDocument.body
                      : e,
                  a.stateNode,
                ),
                rl(e))
              : Ds(F, a.stateNode));
          break;
        case 4:
          ((l = F),
            (i = Se),
            (F = a.stateNode.containerInfo),
            (Se = !0),
            st(e, t, a),
            (F = l),
            (Se = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Pt(2, a, t), ae || Pt(4, a, t), st(e, t, a));
          break;
        case 1:
          (ae ||
            (at(a, t),
            (l = a.stateNode),
            typeof l.componentWillUnmount == "function" && Cd(a, t, l)),
            st(e, t, a));
          break;
        case 21:
          st(e, t, a);
          break;
        case 22:
          ((ae = (l = ae) || a.memoizedState !== null), st(e, t, a), (ae = l));
          break;
        default:
          st(e, t, a);
      }
    }
    function Gd(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          rl(e);
        } catch (a) {
          L(t, t.return, a);
        }
      }
    }
    function Qd(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          rl(e);
        } catch (a) {
          L(t, t.return, a);
        }
    }
    function Kg(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new hs()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new hs()),
            t
          );
        default:
          throw Error(z(435, e.tag));
      }
    }
    function qi(e, t) {
      var a = Kg(e);
      t.forEach(function (l) {
        if (!a.has(l)) {
          a.add(l);
          var i = ah.bind(null, e, l);
          l.then(i, i);
        }
      });
    }
    function ze(e, t) {
      var a = t.deletions;
      if (a !== null)
        for (var l = 0; l < a.length; l++) {
          var i = a[l],
            n = e,
            u = t,
            c = u;
          e: for (; c !== null; ) {
            switch (c.tag) {
              case 27:
                if (ta(c.type)) {
                  ((F = c.stateNode), (Se = !1));
                  break e;
                }
                break;
              case 5:
                ((F = c.stateNode), (Se = !1));
                break e;
              case 3:
              case 4:
                ((F = c.stateNode.containerInfo), (Se = !0));
                break e;
            }
            c = c.return;
          }
          if (F === null) throw Error(z(160));
          (Yd(n, u, i),
            (F = null),
            (Se = !1),
            (n = i.alternate),
            n !== null && (n.return = null),
            (i.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (Xd(t, e), (t = t.sibling));
    }
    var Fe = null;
    function Xd(e, t) {
      var a = e.alternate,
        l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ze(t, e),
            xe(e),
            l & 4 && (Pt(3, e, e.return), mi(3, e), Pt(5, e, e.return)));
          break;
        case 1:
          (ze(t, e),
            xe(e),
            l & 512 && (ae || a === null || at(a, a.return)),
            l & 64 &&
              mt &&
              ((e = e.updateQueue),
              e !== null &&
                ((l = e.callbacks),
                l !== null &&
                  ((a = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = a === null ? l : a.concat(l))))));
          break;
        case 26:
          var i = Fe;
          if (
            (ze(t, e),
            xe(e),
            l & 512 && (ae || a === null || at(a, a.return)),
            l & 4)
          ) {
            var n = a !== null ? a.memoizedState : null;
            if (((l = e.memoizedState), a === null))
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    ((l = e.type),
                      (a = e.memoizedProps),
                      (i = i.ownerDocument || i));
                    t: switch (l) {
                      case "title":
                        ((n = i.getElementsByTagName("title")[0]),
                          (!n ||
                            n[si] ||
                            n[fe] ||
                            n.namespaceURI === "http://www.w3.org/2000/svg" ||
                            n.hasAttribute("itemprop")) &&
                            ((n = i.createElement(l)),
                            i.head.insertBefore(
                              n,
                              i.querySelector("head > title"),
                            )),
                          me(n, l, a),
                          (n[fe] = e),
                          re(n),
                          (l = n));
                        break e;
                      case "link":
                        var u = Rs("link", "href", i).get(l + (a.href || ""));
                        if (u) {
                          for (var c = 0; c < u.length; c++)
                            if (
                              ((n = u[c]),
                              n.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                n.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                n.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                n.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              u.splice(c, 1);
                              break t;
                            }
                        }
                        ((n = i.createElement(l)),
                          me(n, l, a),
                          i.head.appendChild(n));
                        break;
                      case "meta":
                        if (
                          (u = Rs("meta", "content", i).get(
                            l + (a.content || ""),
                          ))
                        ) {
                          for (c = 0; c < u.length; c++)
                            if (
                              ((n = u[c]),
                              n.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                n.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                n.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                n.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                n.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              u.splice(c, 1);
                              break t;
                            }
                        }
                        ((n = i.createElement(l)),
                          me(n, l, a),
                          i.head.appendChild(n));
                        break;
                      default:
                        throw Error(z(468, l));
                    }
                    ((n[fe] = e), re(n), (l = n));
                  }
                  e.stateNode = l;
                } else Ls(i, e.type, e.stateNode);
              else e.stateNode = qs(i, l, e.memoizedProps);
            else
              n !== l
                ? (n === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : n.count--,
                  l === null
                    ? Ls(i, e.type, e.stateNode)
                    : qs(i, l, e.memoizedProps))
                : l === null &&
                  e.stateNode !== null &&
                  Ru(e, e.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          (ze(t, e),
            xe(e),
            l & 512 && (ae || a === null || at(a, a.return)),
            a !== null && l & 4 && Ru(e, e.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            (ze(t, e),
            xe(e),
            l & 512 && (ae || a === null || at(a, a.return)),
            e.flags & 32)
          ) {
            i = e.stateNode;
            try {
              el(i, "");
            } catch (A) {
              L(e, e.return, A);
            }
          }
          (l & 4 &&
            e.stateNode != null &&
            ((i = e.memoizedProps), Ru(e, i, a !== null ? a.memoizedProps : i)),
            l & 1024 && (Bu = !0));
          break;
        case 6:
          if ((ze(t, e), xe(e), l & 4)) {
            if (e.stateNode === null) throw Error(z(162));
            ((l = e.memoizedProps), (a = e.stateNode));
            try {
              a.nodeValue = l;
            } catch (A) {
              L(e, e.return, A);
            }
          }
          break;
        case 3:
          if (
            ((tn = null),
            (i = Fe),
            (Fe = Mn(t.containerInfo)),
            ze(t, e),
            (Fe = i),
            xe(e),
            l & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              rl(t.containerInfo);
            } catch (A) {
              L(e, e.return, A);
            }
          Bu && ((Bu = !1), Zd(e));
          break;
        case 4:
          ((l = Fe),
            (Fe = Mn(e.stateNode.containerInfo)),
            ze(t, e),
            xe(e),
            (Fe = l));
          break;
        case 12:
          (ze(t, e), xe(e));
          break;
        case 31:
          (ze(t, e),
            xe(e),
            l & 4 &&
              ((l = e.updateQueue),
              l !== null && ((e.updateQueue = null), qi(e, l))));
          break;
        case 13:
          (ze(t, e),
            xe(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Zn = Ne()),
            l & 4 &&
              ((l = e.updateQueue),
              l !== null && ((e.updateQueue = null), qi(e, l))));
          break;
        case 22:
          i = e.memoizedState !== null;
          var r = a !== null && a.memoizedState !== null,
            d = mt,
            h = ae;
          if (
            ((mt = d || i),
            (ae = h || r),
            ze(t, e),
            (ae = h),
            (mt = d),
            xe(e),
            l & 8192)
          )
            e: for (
              t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (a === null || r || mt || ae || ca(e)),
                a = null,
                t = e;
              ;

            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (a === null) {
                  r = a = t;
                  try {
                    if (((n = r.stateNode), i))
                      ((u = n.style),
                        typeof u.setProperty == "function"
                          ? u.setProperty("display", "none", "important")
                          : (u.display = "none"));
                    else {
                      c = r.stateNode;
                      var b = r.memoizedProps.style,
                        m =
                          b != null && b.hasOwnProperty("display")
                            ? b.display
                            : null;
                      c.style.display =
                        m == null || typeof m == "boolean"
                          ? ""
                          : ("" + m).trim();
                    }
                  } catch (A) {
                    L(r, r.return, A);
                  }
                }
              } else if (t.tag === 6) {
                if (a === null) {
                  r = t;
                  try {
                    r.stateNode.nodeValue = i ? "" : r.memoizedProps;
                  } catch (A) {
                    L(r, r.return, A);
                  }
                }
              } else if (t.tag === 18) {
                if (a === null) {
                  r = t;
                  try {
                    var g = r.stateNode;
                    i ? Ns(g, !0) : Ns(r.stateNode, !1);
                  } catch (A) {
                    L(r, r.return, A);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break e;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e) break e;
                (a === t && (a = null), (t = t.return));
              }
              (a === t && (a = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          l & 4 &&
            ((l = e.updateQueue),
            l !== null &&
              ((a = l.retryQueue),
              a !== null && ((l.retryQueue = null), qi(e, a))));
          break;
        case 19:
          (ze(t, e),
            xe(e),
            l & 4 &&
              ((l = e.updateQueue),
              l !== null && ((e.updateQueue = null), qi(e, l))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (ze(t, e), xe(e));
      }
    }
    function xe(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var a, l = e.return; l !== null; ) {
            if (qd(l)) {
              a = l;
              break;
            }
            l = l.return;
          }
          if (a == null) throw Error(z(160));
          switch (a.tag) {
            case 27:
              var i = a.stateNode,
                n = Lu(e);
              xn(e, n, i);
              break;
            case 5:
              var u = a.stateNode;
              a.flags & 32 && (el(u, ""), (a.flags &= -33));
              var c = Lu(e);
              xn(e, c, u);
              break;
            case 3:
            case 4:
              var r = a.stateNode.containerInfo,
                d = Lu(e);
              kc(e, d, r);
              break;
            default:
              throw Error(z(161));
          }
        } catch (h) {
          L(e, e.return, h);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Zd(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (Zd(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling));
        }
    }
    function ft(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          (Ld(e, t.alternate, t), (t = t.sibling));
    }
    function ca(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Pt(4, t, t.return), ca(t));
            break;
          case 1:
            at(t, t.return);
            var a = t.stateNode;
            (typeof a.componentWillUnmount == "function" && Cd(t, t.return, a),
              ca(t));
            break;
          case 27:
            Zl(t.stateNode);
          case 26:
          case 5:
            (at(t, t.return), ca(t));
            break;
          case 22:
            t.memoizedState === null && ca(t);
            break;
          case 30:
            ca(t);
            break;
          default:
            ca(t);
        }
        e = e.sibling;
      }
    }
    function dt(e, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
        var l = t.alternate,
          i = e,
          n = t,
          u = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            (dt(i, n, a), mi(4, n));
            break;
          case 1:
            if (
              (dt(i, n, a),
              (l = n),
              (i = l.stateNode),
              typeof i.componentDidMount == "function")
            )
              try {
                i.componentDidMount();
              } catch (d) {
                L(l, l.return, d);
              }
            if (((l = n), (i = l.updateQueue), i !== null)) {
              var c = l.stateNode;
              try {
                var r = i.shared.hiddenCallbacks;
                if (r !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < r.length;
                    i++
                  )
                    Gf(r[i], c);
              } catch (d) {
                L(l, l.return, d);
              }
            }
            (a && u & 64 && Ud(n), Yl(n, n.return));
            break;
          case 27:
            Rd(n);
          case 26:
          case 5:
            (dt(i, n, a), a && l === null && u & 4 && Hd(n), Yl(n, n.return));
            break;
          case 12:
            dt(i, n, a);
            break;
          case 31:
            (dt(i, n, a), a && u & 4 && Gd(i, n));
            break;
          case 13:
            (dt(i, n, a), a && u & 4 && Qd(i, n));
            break;
          case 22:
            (n.memoizedState === null && dt(i, n, a), Yl(n, n.return));
            break;
          case 30:
            break;
          default:
            dt(i, n, a);
        }
        t = t.sibling;
      }
    }
    function wr(e, t) {
      var a = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (a = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== a && (e != null && e.refCount++, a != null && di(a)));
    }
    function kr(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && di(e)));
    }
    function We(e, t, a, l) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) (Vd(e, t, a, l), (t = t.sibling));
    }
    function Vd(e, t, a, l) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (We(e, t, a, l), i & 2048 && mi(9, t));
          break;
        case 1:
          We(e, t, a, l);
          break;
        case 3:
          (We(e, t, a, l),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && di(e))));
          break;
        case 12:
          if (i & 2048) {
            (We(e, t, a, l), (e = t.stateNode));
            try {
              var n = t.memoizedProps,
                u = n.id,
                c = n.onPostCommit;
              typeof c == "function" &&
                c(
                  u,
                  t.alternate === null ? "mount" : "update",
                  e.passiveEffectDuration,
                  -0,
                );
            } catch (r) {
              L(t, t.return, r);
            }
          } else We(e, t, a, l);
          break;
        case 31:
          We(e, t, a, l);
          break;
        case 13:
          We(e, t, a, l);
          break;
        case 23:
          break;
        case 22:
          ((n = t.stateNode),
            (u = t.alternate),
            t.memoizedState !== null
              ? n._visibility & 2
                ? We(e, t, a, l)
                : Gl(e, t)
              : n._visibility & 2
                ? We(e, t, a, l)
                : ((n._visibility |= 2),
                  Da(e, t, a, l, (t.subtreeFlags & 10256) !== 0 || !1)),
            i & 2048 && wr(u, t));
          break;
        case 24:
          (We(e, t, a, l), i & 2048 && kr(t.alternate, t));
          break;
        default:
          We(e, t, a, l);
      }
    }
    function Da(e, t, a, l, i) {
      for (
        i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;

      ) {
        var n = e,
          u = t,
          c = a,
          r = l,
          d = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (Da(n, u, c, r, i), mi(8, u));
            break;
          case 23:
            break;
          case 22:
            var h = u.stateNode;
            (u.memoizedState !== null
              ? h._visibility & 2
                ? Da(n, u, c, r, i)
                : Gl(n, u)
              : ((h._visibility |= 2), Da(n, u, c, r, i)),
              i && d & 2048 && wr(u.alternate, u));
            break;
          case 24:
            (Da(n, u, c, r, i), i && d & 2048 && kr(u.alternate, u));
            break;
          default:
            Da(n, u, c, r, i);
        }
        t = t.sibling;
      }
    }
    function Gl(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var a = e,
            l = t,
            i = l.flags;
          switch (l.tag) {
            case 22:
              (Gl(a, l), i & 2048 && wr(l.alternate, l));
              break;
            case 24:
              (Gl(a, l), i & 2048 && kr(l.alternate, l));
              break;
            default:
              Gl(a, l);
          }
          t = t.sibling;
        }
    }
    var Nl = 8192;
    function Oa(e, t, a) {
      if (e.subtreeFlags & Nl)
        for (e = e.child; e !== null; ) (Kd(e, t, a), (e = e.sibling));
    }
    function Kd(e, t, a) {
      switch (e.tag) {
        case 26:
          (Oa(e, t, a),
            e.flags & Nl &&
              e.memoizedState !== null &&
              Dh(a, Fe, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Oa(e, t, a);
          break;
        case 3:
        case 4:
          var l = Fe;
          ((Fe = Mn(e.stateNode.containerInfo)), Oa(e, t, a), (Fe = l));
          break;
        case 22:
          e.memoizedState === null &&
            ((l = e.alternate),
            l !== null && l.memoizedState !== null
              ? ((l = Nl), (Nl = 16777216), Oa(e, t, a), (Nl = l))
              : Oa(e, t, a));
          break;
        default:
          Oa(e, t, a);
      }
    }
    function Jd(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function El(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var l = t[a];
            ((ce = l), Fd(l, e));
          }
        Jd(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) (Wd(e), (e = e.sibling));
    }
    function Wd(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (El(e), e.flags & 2048 && Pt(9, e, e.return));
          break;
        case 3:
          El(e);
          break;
        case 12:
          El(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Ii(e))
            : El(e);
          break;
        default:
          El(e);
      }
    }
    function Ii(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var l = t[a];
            ((ce = l), Fd(l, e));
          }
        Jd(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Pt(8, t, t.return), Ii(t));
            break;
          case 22:
            ((a = t.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), Ii(t)));
            break;
          default:
            Ii(t);
        }
        e = e.sibling;
      }
    }
    function Fd(e, t) {
      for (; ce !== null; ) {
        var a = ce;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Pt(8, a, t);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var l = a.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            di(a.memoizedState.cache);
        }
        if (((l = a.child), l !== null)) ((l.return = a), (ce = l));
        else
          e: for (a = e; ce !== null; ) {
            l = ce;
            var i = l.sibling,
              n = l.return;
            if ((Bd(l), l === a)) {
              ce = null;
              break e;
            }
            if (i !== null) {
              ((i.return = n), (ce = i));
              break e;
            }
            ce = n;
          }
      }
    }
    var Jg = {
        getCacheForType: function (e) {
          var t = pe(le),
            a = t.data.get(e);
          return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
        },
        cacheSignal: function () {
          return pe(le).controller.signal;
        },
      },
      Wg = typeof WeakMap == "function" ? WeakMap : Map,
      H = 0,
      G = null,
      _ = null,
      U = 0,
      R = 0,
      Te = null,
      Rt = !1,
      pl = !1,
      Tr = !1,
      Et = 0,
      P = 0,
      It = 0,
      da = 0,
      Mr = 0,
      De = 0,
      il = 0,
      Ql = null,
      je = null,
      Tc = !1,
      Zn = 0,
      $d = 0,
      Sn = 1 / 0,
      jn = null,
      Zt = null,
      ne = 0,
      Vt = null,
      nl = null,
      zt = 0,
      Mc = 0,
      Oc = null,
      Pd = null,
      Xl = 0,
      Dc = null;
    function Ce() {
      return (H & 2) !== 0 && U !== 0 ? U & -U : k.T !== null ? Dr() : cf();
    }
    function Id() {
      if (De === 0)
        if ((U & 536870912) === 0 || C) {
          var e = ki;
          ((ki <<= 1), (ki & 3932160) === 0 && (ki = 262144), (De = e));
        } else De = 536870912;
      return ((e = qe.current), e !== null && (e.flags |= 32), De);
    }
    function Ae(e, t, a) {
      (((e === G && (R === 2 || R === 9)) || e.cancelPendingCommit !== null) &&
        (ul(e, 0), Lt(e, U, De, !1)),
        oi(e, a),
        ((H & 2) === 0 || e !== G) &&
          (e === G && ((H & 2) === 0 && (da |= a), P === 4 && Lt(e, U, De, !1)),
          nt(e)));
    }
    function ep(e, t, a) {
      if ((H & 6) !== 0) throw Error(z(327));
      var l = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || ri(e, t),
        i = l ? Pg(e, t) : Yu(e, t, !0),
        n = l;
      do {
        if (i === 0) {
          pl && !l && Lt(e, t, 0, !1);
          break;
        } else {
          if (((a = e.current.alternate), n && !Fg(a))) {
            ((i = Yu(e, t, !1)), (n = !1));
            continue;
          }
          if (i === 2) {
            if (((n = t), e.errorRecoveryDisabledLanes & n)) var u = 0;
            else
              ((u = e.pendingLanes & -536870913),
                (u = u !== 0 ? u : u & 536870912 ? 536870912 : 0));
            if (u !== 0) {
              t = u;
              e: {
                var c = e;
                i = Ql;
                var r = c.current.memoizedState.isDehydrated;
                if (
                  (r && (ul(c, u).flags |= 256), (u = Yu(c, u, !1)), u !== 2)
                ) {
                  if (Tr && !r) {
                    ((c.errorRecoveryDisabledLanes |= n), (da |= n), (i = 4));
                    break e;
                  }
                  ((n = je),
                    (je = i),
                    n !== null &&
                      (je === null ? (je = n) : je.push.apply(je, n)));
                }
                i = u;
              }
              if (((n = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (ul(e, 0), Lt(e, t, 0, !0));
            break;
          }
          e: {
            switch (((l = e), (n = i), n)) {
              case 0:
              case 1:
                throw Error(z(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                Lt(l, t, De, !Rt);
                break e;
              case 2:
                je = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(z(329));
            }
            if ((t & 62914560) === t && ((i = Zn + 300 - Ne()), 10 < i)) {
              if ((Lt(l, t, De, !Rt), Un(l, 0, !0) !== 0)) break e;
              ((zt = t),
                (l.timeoutHandle = zp(
                  ys.bind(
                    null,
                    l,
                    a,
                    je,
                    jn,
                    Tc,
                    t,
                    De,
                    da,
                    il,
                    Rt,
                    n,
                    "Throttled",
                    -0,
                    0,
                  ),
                  i,
                )));
              break e;
            }
            ys(l, a, je, jn, Tc, t, De, da, il, Rt, n, null, -0, 0);
          }
        }
        break;
      } while (!0);
      nt(e);
    }
    function ys(e, t, a, l, i, n, u, c, r, d, h, b, m, g) {
      if (
        ((e.timeoutHandle = -1),
        (b = t.subtreeFlags),
        b & 8192 || (b & 16785408) === 16785408)
      ) {
        ((b = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: ht,
        }),
          Kd(t, n, b));
        var A =
          (n & 62914560) === n
            ? Zn - Ne()
            : (n & 4194048) === n
              ? $d - Ne()
              : 0;
        if (((A = Nh(b, A)), A !== null)) {
          ((zt = n),
            (e.cancelPendingCommit = A(
              vs.bind(null, e, t, n, a, l, i, u, c, r, h, b, null, m, g),
            )),
            Lt(e, n, u, !d));
          return;
        }
      }
      vs(e, t, n, a, l, i, u, c, r);
    }
    function Fg(e) {
      for (var t = e; ; ) {
        var a = t.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          t.flags & 16384 &&
          ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var l = 0; l < a.length; l++) {
            var i = a[l],
              n = i.getSnapshot;
            i = i.value;
            try {
              if (!He(n(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          ((a.return = t), (t = a));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Lt(e, t, a, l) {
      ((t &= ~Mr),
        (t &= ~da),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        l && (e.warmLanes |= t),
        (l = e.expirationTimes));
      for (var i = t; 0 < i; ) {
        var n = 31 - Ue(i),
          u = 1 << n;
        ((l[n] = -1), (i &= ~u));
      }
      a !== 0 && lf(e, a, t);
    }
    function Vn() {
      return (H & 6) === 0 ? (gi(0, !1), !1) : !0;
    }
    function Or() {
      if (_ !== null) {
        if (R === 0) var e = _.return;
        else ((e = _), (yt = Sa = null), gr(e), (Wa = null), (Pl = 0), (e = _));
        for (; e !== null; ) (_d(e.alternate, e), (e = e.return));
        _ = null;
      }
    }
    function ul(e, t) {
      var a = e.timeoutHandle;
      (a !== -1 && ((e.timeoutHandle = -1), mh(a)),
        (a = e.cancelPendingCommit),
        a !== null && ((e.cancelPendingCommit = null), a()),
        (zt = 0),
        Or(),
        (G = e),
        (_ = a = bt(e.current, null)),
        (U = t),
        (R = 0),
        (Te = null),
        (Rt = !1),
        (pl = ri(e, t)),
        (Tr = !1),
        (il = De = Mr = da = It = P = 0),
        (je = Ql = null),
        (Tc = !1),
        (t & 8) !== 0 && (t |= t & 32));
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= t; 0 < l; ) {
          var i = 31 - Ue(l),
            n = 1 << i;
          ((t |= e[i]), (l &= ~n));
        }
      return ((Et = t), Rn(), a);
    }
    function tp(e, t) {
      ((O = null),
        (k.H = ei),
        t === dl || t === Bn
          ? ((t = Wo()), (R = 3))
          : t === rr
            ? ((t = Wo()), (R = 4))
            : (R =
                t === Ar
                  ? 8
                  : t !== null &&
                      typeof t == "object" &&
                      typeof t.then == "function"
                    ? 6
                    : 1),
        (Te = t),
        _ === null && ((P = 1), vn(e, Xe(t, e.current))));
    }
    function ap() {
      var e = qe.current;
      return e === null
        ? !0
        : (U & 4194048) === U
          ? Ve === null
          : (U & 62914560) === U || (U & 536870912) !== 0
            ? e === Ve
            : !1;
    }
    function lp() {
      var e = k.H;
      return ((k.H = ei), e === null ? ei : e);
    }
    function ip() {
      var e = k.A;
      return ((k.A = Jg), e);
    }
    function An() {
      ((P = 4),
        Rt || ((U & 4194048) !== U && qe.current !== null) || (pl = !0),
        ((It & 134217727) === 0 && (da & 134217727) === 0) ||
          G === null ||
          Lt(G, U, De, !1));
    }
    function Yu(e, t, a) {
      var l = H;
      H |= 2;
      var i = lp(),
        n = ip();
      ((G !== e || U !== t) && ((jn = null), ul(e, t)), (t = !1));
      var u = P;
      e: do
        try {
          if (R !== 0 && _ !== null) {
            var c = _,
              r = Te;
            switch (R) {
              case 8:
                (Or(), (u = 6));
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                qe.current === null && (t = !0);
                var d = R;
                if (((R = 0), (Te = null), Xa(e, c, r, d), a && pl)) {
                  u = 0;
                  break e;
                }
                break;
              default:
                ((d = R), (R = 0), (Te = null), Xa(e, c, r, d));
            }
          }
          ($g(), (u = P));
          break;
        } catch (h) {
          tp(e, h);
        }
      while (!0);
      return (
        t && e.shellSuspendCounter++,
        (yt = Sa = null),
        (H = l),
        (k.H = i),
        (k.A = n),
        _ === null && ((G = null), (U = 0), Rn()),
        u
      );
    }
    function $g() {
      for (; _ !== null; ) np(_);
    }
    function Pg(e, t) {
      var a = H;
      H |= 2;
      var l = lp(),
        i = ip();
      G !== e || U !== t
        ? ((jn = null), (Sn = Ne() + 500), ul(e, t))
        : (pl = ri(e, t));
      e: do
        try {
          if (R !== 0 && _ !== null) {
            t = _;
            var n = Te;
            t: switch (R) {
              case 1:
                ((R = 0), (Te = null), Xa(e, t, n, 1));
                break;
              case 2:
              case 9:
                if (Jo(n)) {
                  ((R = 0), (Te = null), bs(t));
                  break;
                }
                ((t = function () {
                  ((R !== 2 && R !== 9) || G !== e || (R = 7), nt(e));
                }),
                  n.then(t, t));
                break e;
              case 3:
                R = 7;
                break e;
              case 4:
                R = 5;
                break e;
              case 7:
                Jo(n)
                  ? ((R = 0), (Te = null), bs(t))
                  : ((R = 0), (Te = null), Xa(e, t, n, 7));
                break;
              case 5:
                var u = null;
                switch (_.tag) {
                  case 26:
                    u = _.memoizedState;
                  case 5:
                  case 27:
                    var c = _;
                    if (u ? Ep(u) : c.stateNode.complete) {
                      ((R = 0), (Te = null));
                      var r = c.sibling;
                      if (r !== null) _ = r;
                      else {
                        var d = c.return;
                        d !== null ? ((_ = d), Kn(d)) : (_ = null);
                      }
                      break t;
                    }
                }
                ((R = 0), (Te = null), Xa(e, t, n, 5));
                break;
              case 6:
                ((R = 0), (Te = null), Xa(e, t, n, 6));
                break;
              case 8:
                (Or(), (P = 6));
                break e;
              default:
                throw Error(z(462));
            }
          }
          Ig();
          break;
        } catch (h) {
          tp(e, h);
        }
      while (!0);
      return (
        (yt = Sa = null),
        (k.H = l),
        (k.A = i),
        (H = a),
        _ !== null ? 0 : ((G = null), (U = 0), Rn(), P)
      );
    }
    function Ig() {
      for (; _ !== null && !Sm(); ) np(_);
    }
    function np(e) {
      var t = Nd(e.alternate, e, Et);
      ((e.memoizedProps = e.pendingProps), t === null ? Kn(e) : (_ = t));
    }
    function bs(e) {
      var t = e,
        a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = fs(a, t, t.pendingProps, t.type, void 0, U);
          break;
        case 11:
          t = fs(a, t, t.pendingProps, t.type.render, t.ref, U);
          break;
        case 5:
          gr(t);
        default:
          (_d(a, t), (t = _ = _f(t, Et)), (t = Nd(a, t, Et)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? Kn(e) : (_ = t));
    }
    function Xa(e, t, a, l) {
      ((yt = Sa = null), gr(t), (Wa = null), (Pl = 0));
      var i = t.return;
      try {
        if (Yg(e, i, t, a, U)) {
          ((P = 1), vn(e, Xe(a, e.current)), (_ = null));
          return;
        }
      } catch (n) {
        if (i !== null) throw ((_ = i), n);
        ((P = 1), vn(e, Xe(a, e.current)), (_ = null));
        return;
      }
      t.flags & 32768
        ? (C || l === 1
            ? (e = !0)
            : pl || (U & 536870912) !== 0
              ? (e = !1)
              : ((Rt = e = !0),
                (l === 2 || l === 9 || l === 3 || l === 6) &&
                  ((l = qe.current),
                  l !== null && l.tag === 13 && (l.flags |= 16384))),
          up(t, e))
        : Kn(t);
    }
    function Kn(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          up(t, Rt);
          return;
        }
        e = t.return;
        var a = Xg(t.alternate, t, Et);
        if (a !== null) {
          _ = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          _ = t;
          return;
        }
        _ = t = e;
      } while (t !== null);
      P === 0 && (P = 5);
    }
    function up(e, t) {
      do {
        var a = Zg(e.alternate, e);
        if (a !== null) {
          ((a.flags &= 32767), (_ = a));
          return;
        }
        if (
          ((a = e.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          _ = e;
          return;
        }
        _ = e = a;
      } while (e !== null);
      ((P = 6), (_ = null));
    }
    function vs(e, t, a, l, i, n, u, c, r) {
      e.cancelPendingCommit = null;
      do Jn();
      while (ne !== 0);
      if ((H & 6) !== 0) throw Error(z(327));
      if (t !== null) {
        if (t === e.current) throw Error(z(177));
        if (
          ((n = t.lanes | t.childLanes),
          (n |= tr),
          Nm(e, a, n, u, c, r),
          e === G && ((_ = G = null), (U = 0)),
          (nl = t),
          (Vt = e),
          (zt = a),
          (Mc = n),
          (Oc = i),
          (Pd = l),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              lh(rn, function () {
                return (fp(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (l = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || l)
        ) {
          ((l = k.T), (k.T = null), (i = q.p), (q.p = 2), (u = H), (H |= 4));
          try {
            Vg(e, t, a);
          } finally {
            ((H = u), (q.p = i), (k.T = l));
          }
        }
        ((ne = 1), cp(), rp(), op());
      }
    }
    function cp() {
      if (ne === 1) {
        ne = 0;
        var e = Vt,
          t = nl,
          a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          ((a = k.T), (k.T = null));
          var l = q.p;
          q.p = 2;
          var i = H;
          H |= 4;
          try {
            Xd(t, e);
            var n = Cc,
              u = Ef(e.containerInfo),
              c = n.focusedElem,
              r = n.selectionRange;
            if (
              u !== c &&
              c &&
              c.ownerDocument &&
              Af(c.ownerDocument.documentElement, c)
            ) {
              if (r !== null && er(c)) {
                var d = r.start,
                  h = r.end;
                if ((h === void 0 && (h = d), "selectionStart" in c))
                  ((c.selectionStart = d),
                    (c.selectionEnd = Math.min(h, c.value.length)));
                else {
                  var b = c.ownerDocument || document,
                    m = (b && b.defaultView) || window;
                  if (m.getSelection) {
                    var g = m.getSelection(),
                      A = c.textContent.length,
                      x = Math.min(r.start, A),
                      E = r.end === void 0 ? x : Math.min(r.end, A);
                    !g.extend && x > E && ((u = E), (E = x), (x = u));
                    var f = Yo(c, x),
                      o = Yo(c, E);
                    if (
                      f &&
                      o &&
                      (g.rangeCount !== 1 ||
                        g.anchorNode !== f.node ||
                        g.anchorOffset !== f.offset ||
                        g.focusNode !== o.node ||
                        g.focusOffset !== o.offset)
                    ) {
                      var p = b.createRange();
                      (p.setStart(f.node, f.offset),
                        g.removeAllRanges(),
                        x > E
                          ? (g.addRange(p), g.extend(o.node, o.offset))
                          : (p.setEnd(o.node, o.offset), g.addRange(p)));
                    }
                  }
                }
              }
              for (b = [], g = c; (g = g.parentNode); )
                g.nodeType === 1 &&
                  b.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
              for (
                typeof c.focus == "function" && c.focus(), c = 0;
                c < b.length;
                c++
              ) {
                var v = b[c];
                ((v.element.scrollLeft = v.left),
                  (v.element.scrollTop = v.top));
              }
            }
            ((Nn = !!Uc), (Cc = Uc = null));
          } finally {
            ((H = i), (q.p = l), (k.T = a));
          }
        }
        ((e.current = t), (ne = 2));
      }
    }
    function rp() {
      if (ne === 2) {
        ne = 0;
        var e = Vt,
          t = nl,
          a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          ((a = k.T), (k.T = null));
          var l = q.p;
          q.p = 2;
          var i = H;
          H |= 4;
          try {
            Ld(e, t.alternate, t);
          } finally {
            ((H = i), (q.p = l), (k.T = a));
          }
        }
        ne = 3;
      }
    }
    function op() {
      if (ne === 4 || ne === 3) {
        ((ne = 0), jm());
        var e = Vt,
          t = nl,
          a = zt,
          l = Pd;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? (ne = 5)
          : ((ne = 0), (nl = Vt = null), sp(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (Zt = null),
          Kc(a),
          (t = t.stateNode),
          _e && typeof _e.onCommitFiberRoot == "function")
        )
          try {
            _e.onCommitFiberRoot(
              ci,
              t,
              void 0,
              (t.current.flags & 128) === 128,
            );
          } catch {}
        if (l !== null) {
          ((t = k.T), (i = q.p), (q.p = 2), (k.T = null));
          try {
            for (var n = e.onRecoverableError, u = 0; u < l.length; u++) {
              var c = l[u];
              n(c.value, { componentStack: c.stack });
            }
          } finally {
            ((k.T = t), (q.p = i));
          }
        }
        ((zt & 3) !== 0 && Jn(),
          nt(e),
          (i = e.pendingLanes),
          (a & 261930) !== 0 && (i & 42) !== 0
            ? e === Dc
              ? Xl++
              : ((Xl = 0), (Dc = e))
            : (Xl = 0),
          gi(0, !1));
      }
    }
    function sp(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), di(t)));
    }
    function Jn() {
      return (cp(), rp(), op(), fp());
    }
    function fp() {
      if (ne !== 5) return !1;
      var e = Vt,
        t = Mc;
      Mc = 0;
      var a = Kc(zt),
        l = k.T,
        i = q.p;
      try {
        ((q.p = 32 > a ? 32 : a), (k.T = null), (a = Oc), (Oc = null));
        var n = Vt,
          u = zt;
        if (((ne = 0), (nl = Vt = null), (zt = 0), (H & 6) !== 0))
          throw Error(z(331));
        var c = H;
        if (
          ((H |= 4),
          Wd(n.current),
          Vd(n, n.current, u, a),
          (H = c),
          gi(0, !1),
          _e && typeof _e.onPostCommitFiberRoot == "function")
        )
          try {
            _e.onPostCommitFiberRoot(ci, n);
          } catch {}
        return !0;
      } finally {
        ((q.p = i), (k.T = l), sp(e, t));
      }
    }
    function zs(e, t, a) {
      ((t = Xe(a, t)),
        (t = Ac(e.stateNode, t, 2)),
        (e = Xt(e, t, 2)),
        e !== null && (oi(e, 2), nt(e)));
    }
    function L(e, t, a) {
      if (e.tag === 3) zs(e, e, a);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            zs(t, e, a);
            break;
          } else if (t.tag === 1) {
            var l = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof l.componentDidCatch == "function" &&
                (Zt === null || !Zt.has(l)))
            ) {
              ((e = Xe(a, e)),
                (a = wd(2)),
                (l = Xt(t, a, 2)),
                l !== null && (kd(a, l, t, e), oi(l, 2), nt(l)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Gu(e, t, a) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new Wg();
        var i = new Set();
        l.set(t, i);
      } else ((i = l.get(t)), i === void 0 && ((i = new Set()), l.set(t, i)));
      i.has(a) ||
        ((Tr = !0), i.add(a), (e = eh.bind(null, e, t, a)), t.then(e, e));
    }
    function eh(e, t, a) {
      var l = e.pingCache;
      (l !== null && l.delete(t),
        (e.pingedLanes |= e.suspendedLanes & a),
        (e.warmLanes &= ~a),
        G === e &&
          (U & a) === a &&
          (P === 4 || (P === 3 && (U & 62914560) === U && 300 > Ne() - Zn)
            ? (H & 2) === 0 && ul(e, 0)
            : (Mr |= a),
          il === U && (il = 0)),
        nt(e));
    }
    function dp(e, t) {
      (t === 0 && (t = af()), (e = xa(e, t)), e !== null && (oi(e, t), nt(e)));
    }
    function th(e) {
      var t = e.memoizedState,
        a = 0;
      (t !== null && (a = t.retryLane), dp(e, a));
    }
    function ah(e, t) {
      var a = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode,
            i = e.memoizedState;
          i !== null && (a = i.retryLane);
          break;
        case 19:
          l = e.stateNode;
          break;
        case 22:
          l = e.stateNode._retryCache;
          break;
        default:
          throw Error(z(314));
      }
      (l !== null && l.delete(t), dp(e, a));
    }
    function lh(e, t) {
      return Zc(e, t);
    }
    var En = null,
      Na = null,
      Nc = !1,
      wn = !1,
      Qu = !1,
      Bt = 0;
    function nt(e) {
      (e !== Na &&
        e.next === null &&
        (Na === null ? (En = Na = e) : (Na = Na.next = e)),
        (wn = !0),
        Nc || ((Nc = !0), nh()));
    }
    function gi(e, t) {
      if (!Qu && wn) {
        Qu = !0;
        do
          for (var a = !1, l = En; l !== null; ) {
            if (!t)
              if (e !== 0) {
                var i = l.pendingLanes;
                if (i === 0) var n = 0;
                else {
                  var u = l.suspendedLanes,
                    c = l.pingedLanes;
                  ((n = (1 << (31 - Ue(42 | e) + 1)) - 1),
                    (n &= i & ~(u & ~c)),
                    (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
                }
                n !== 0 && ((a = !0), xs(l, n));
              } else
                ((n = U),
                  (n = Un(
                    l,
                    l === G ? n : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                  )),
                  (n & 3) === 0 || ri(l, n) || ((a = !0), xs(l, n)));
            l = l.next;
          }
        while (a);
        Qu = !1;
      }
    }
    function ih() {
      pp();
    }
    function pp() {
      wn = Nc = !1;
      var e = 0;
      Bt !== 0 && ph() && (e = Bt);
      for (var t = Ne(), a = null, l = En; l !== null; ) {
        var i = l.next,
          n = mp(l, t);
        (n === 0
          ? ((l.next = null),
            a === null ? (En = i) : (a.next = i),
            i === null && (Na = a))
          : ((a = l), (e !== 0 || (n & 3) !== 0) && (wn = !0)),
          (l = i));
      }
      ((ne !== 0 && ne !== 5) || gi(e, !1), Bt !== 0 && (Bt = 0));
    }
    function mp(e, t) {
      for (
        var a = e.suspendedLanes,
          l = e.pingedLanes,
          i = e.expirationTimes,
          n = e.pendingLanes & -62914561;
        0 < n;

      ) {
        var u = 31 - Ue(n),
          c = 1 << u,
          r = i[u];
        (r === -1
          ? ((c & a) === 0 || (c & l) !== 0) && (i[u] = Dm(c, t))
          : r <= t && (e.expiredLanes |= c),
          (n &= ~c));
      }
      if (
        ((t = G),
        (a = U),
        (a = Un(
          e,
          e === t ? a : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (l = e.callbackNode),
        a === 0 ||
          (e === t && (R === 2 || R === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          l !== null && l !== null && bu(l),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if ((a & 3) === 0 || ri(e, a)) {
        if (((t = a & -a), t === e.callbackPriority)) return t;
        switch ((l !== null && bu(l), Kc(a))) {
          case 2:
          case 8:
            a = ef;
            break;
          case 32:
            a = rn;
            break;
          case 268435456:
            a = tf;
            break;
          default:
            a = rn;
        }
        return (
          (l = gp.bind(null, e)),
          (a = Zc(a, l)),
          (e.callbackPriority = t),
          (e.callbackNode = a),
          t
        );
      }
      return (
        l !== null && l !== null && bu(l),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function gp(e, t) {
      if (ne !== 0 && ne !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var a = e.callbackNode;
      if (Jn() && e.callbackNode !== a) return null;
      var l = U;
      return (
        (l = Un(
          e,
          e === G ? l : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        l === 0
          ? null
          : (ep(e, l, t),
            mp(e, Ne()),
            e.callbackNode != null && e.callbackNode === a
              ? gp.bind(null, e)
              : null)
      );
    }
    function xs(e, t) {
      if (Jn()) return null;
      ep(e, t, !0);
    }
    function nh() {
      gh(function () {
        (H & 6) !== 0 ? Zc(Is, ih) : pp();
      });
    }
    function Dr() {
      if (Bt === 0) {
        var e = tl;
        (e === 0 && ((e = wi), (wi <<= 1), (wi & 261888) === 0 && (wi = 256)),
          (Bt = e));
      }
      return Bt;
    }
    function Ss(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean"
        ? null
        : typeof e == "function"
          ? e
          : Xi("" + e);
    }
    function js(e, t) {
      var a = t.ownerDocument.createElement("input");
      return (
        (a.name = t.name),
        (a.value = t.value),
        e.id && a.setAttribute("form", e.id),
        t.parentNode.insertBefore(a, t),
        (e = new FormData(e)),
        a.parentNode.removeChild(a),
        e
      );
    }
    function uh(e, t, a, l, i) {
      if (t === "submit" && a && a.stateNode === i) {
        var n = Ss((i[Ee] || null).action),
          u = l.submitter;
        u &&
          ((t = (t = u[Ee] || null)
            ? Ss(t.formAction)
            : u.getAttribute("formAction")),
          t !== null && ((n = t), (u = null)));
        var c = new Cn("action", "action", null, l, i);
        e.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (l.defaultPrevented) {
                  if (Bt !== 0) {
                    var r = u ? js(i, u) : new FormData(i);
                    Sc(
                      a,
                      { pending: !0, data: r, method: i.method, action: n },
                      null,
                      r,
                    );
                  }
                } else
                  typeof n == "function" &&
                    (c.preventDefault(),
                    (r = u ? js(i, u) : new FormData(i)),
                    Sc(
                      a,
                      { pending: !0, data: r, method: i.method, action: n },
                      n,
                      r,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (Ri = 0; Ri < sc.length; Ri++)
      ((Li = sc[Ri]),
        (As = Li.toLowerCase()),
        (Es = Li[0].toUpperCase() + Li.slice(1)),
        $e(As, "on" + Es));
    var Li, As, Es, Ri;
    $e(kf, "onAnimationEnd");
    $e(Tf, "onAnimationIteration");
    $e(Mf, "onAnimationStart");
    $e("dblclick", "onDoubleClick");
    $e("focusin", "onFocus");
    $e("focusout", "onBlur");
    $e(Ag, "onTransitionRun");
    $e(Eg, "onTransitionStart");
    $e(wg, "onTransitionCancel");
    $e(Of, "onTransitionEnd");
    Ia("onMouseEnter", ["mouseout", "mouseover"]);
    Ia("onMouseLeave", ["mouseout", "mouseover"]);
    Ia("onPointerEnter", ["pointerout", "pointerover"]);
    Ia("onPointerLeave", ["pointerout", "pointerover"]);
    ba(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    ba(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    ba("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    ba(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    ba(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    ba(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var ti =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      ch = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(ti),
      );
    function hp(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var l = e[a],
          i = l.event;
        l = l.listeners;
        e: {
          var n = void 0;
          if (t)
            for (var u = l.length - 1; 0 <= u; u--) {
              var c = l[u],
                r = c.instance,
                d = c.currentTarget;
              if (((c = c.listener), r !== n && i.isPropagationStopped()))
                break e;
              ((n = c), (i.currentTarget = d));
              try {
                n(i);
              } catch (h) {
                sn(h);
              }
              ((i.currentTarget = null), (n = r));
            }
          else
            for (u = 0; u < l.length; u++) {
              if (
                ((c = l[u]),
                (r = c.instance),
                (d = c.currentTarget),
                (c = c.listener),
                r !== n && i.isPropagationStopped())
              )
                break e;
              ((n = c), (i.currentTarget = d));
              try {
                n(i);
              } catch (h) {
                sn(h);
              }
              ((i.currentTarget = null), (n = r));
            }
        }
      }
    }
    function N(e, t) {
      var a = t[ac];
      a === void 0 && (a = t[ac] = new Set());
      var l = e + "__bubble";
      a.has(l) || (yp(t, e, 2, !1), a.add(l));
    }
    function Xu(e, t, a) {
      var l = 0;
      (t && (l |= 4), yp(a, e, l, t));
    }
    var Bi = "_reactListening" + Math.random().toString(36).slice(2);
    function Nr(e) {
      if (!e[Bi]) {
        ((e[Bi] = !0),
          rf.forEach(function (a) {
            a !== "selectionchange" &&
              (ch.has(a) || Xu(a, !1, e), Xu(a, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Bi] || ((t[Bi] = !0), Xu("selectionchange", !1, t));
      }
    }
    function yp(e, t, a, l) {
      switch (Op(t)) {
        case 2:
          var i = Ch;
          break;
        case 8:
          i = Hh;
          break;
        default:
          i = Hr;
      }
      ((a = i.bind(null, t, a, e)),
        (i = void 0),
        !cc ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (i = !0),
        l
          ? i !== void 0
            ? e.addEventListener(t, a, { capture: !0, passive: i })
            : e.addEventListener(t, a, !0)
          : i !== void 0
            ? e.addEventListener(t, a, { passive: i })
            : e.addEventListener(t, a, !1));
    }
    function Zu(e, t, a, l, i) {
      var n = l;
      if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
        e: for (;;) {
          if (l === null) return;
          var u = l.tag;
          if (u === 3 || u === 4) {
            var c = l.stateNode.containerInfo;
            if (c === i) break;
            if (u === 4)
              for (u = l.return; u !== null; ) {
                var r = u.tag;
                if ((r === 3 || r === 4) && u.stateNode.containerInfo === i)
                  return;
                u = u.return;
              }
            for (; c !== null; ) {
              if (((u = Ca(c)), u === null)) return;
              if (((r = u.tag), r === 5 || r === 6 || r === 26 || r === 27)) {
                l = n = u;
                continue e;
              }
              c = c.parentNode;
            }
          }
          l = l.return;
        }
      hf(function () {
        var d = n,
          h = Fc(a),
          b = [];
        e: {
          var m = Df.get(e);
          if (m !== void 0) {
            var g = Cn,
              A = e;
            switch (e) {
              case "keypress":
                if (Vi(a) === 0) break e;
              case "keydown":
              case "keyup":
                g = ag;
                break;
              case "focusin":
                ((A = "focus"), (g = ju));
                break;
              case "focusout":
                ((A = "blur"), (g = ju));
                break;
              case "beforeblur":
              case "afterblur":
                g = ju;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                g = No;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                g = Xm;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                g = ng;
                break;
              case kf:
              case Tf:
              case Mf:
                g = Km;
                break;
              case Of:
                g = cg;
                break;
              case "scroll":
              case "scrollend":
                g = Gm;
                break;
              case "wheel":
                g = og;
                break;
              case "copy":
              case "cut":
              case "paste":
                g = Wm;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                g = Uo;
                break;
              case "toggle":
              case "beforetoggle":
                g = fg;
            }
            var x = (t & 4) !== 0,
              E = !x && (e === "scroll" || e === "scrollend"),
              f = x ? (m !== null ? m + "Capture" : null) : m;
            x = [];
            for (var o = d, p; o !== null; ) {
              var v = o;
              if (
                ((p = v.stateNode),
                (v = v.tag),
                (v !== 5 && v !== 26 && v !== 27) ||
                  p === null ||
                  f === null ||
                  ((v = Kl(o, f)), v != null && x.push(ai(o, v, p))),
                E)
              )
                break;
              o = o.return;
            }
            0 < x.length &&
              ((m = new g(m, A, null, a, h)),
              b.push({ event: m, listeners: x }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((m = e === "mouseover" || e === "pointerover"),
              (g = e === "mouseout" || e === "pointerout"),
              m &&
                a !== uc &&
                (A = a.relatedTarget || a.fromElement) &&
                (Ca(A) || A[ol]))
            )
              break e;
            if (
              (g || m) &&
              ((m =
                h.window === h
                  ? h
                  : (m = h.ownerDocument)
                    ? m.defaultView || m.parentWindow
                    : window),
              g
                ? ((A = a.relatedTarget || a.toElement),
                  (g = d),
                  (A = A ? Ca(A) : null),
                  A !== null &&
                    ((E = ui(A)),
                    (x = A.tag),
                    A !== E || (x !== 5 && x !== 27 && x !== 6)) &&
                    (A = null))
                : ((g = null), (A = d)),
              g !== A)
            ) {
              if (
                ((x = No),
                (v = "onMouseLeave"),
                (f = "onMouseEnter"),
                (o = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((x = Uo),
                  (v = "onPointerLeave"),
                  (f = "onPointerEnter"),
                  (o = "pointer")),
                (E = g == null ? m : Ol(g)),
                (p = A == null ? m : Ol(A)),
                (m = new x(v, o + "leave", g, a, h)),
                (m.target = E),
                (m.relatedTarget = p),
                (v = null),
                Ca(h) === d &&
                  ((x = new x(f, o + "enter", A, a, h)),
                  (x.target = p),
                  (x.relatedTarget = E),
                  (v = x)),
                (E = v),
                g && A)
              )
                t: {
                  for (x = rh, f = g, o = A, p = 0, v = f; v; v = x(v)) p++;
                  v = 0;
                  for (var w = o; w; w = x(w)) v++;
                  for (; 0 < p - v; ) ((f = x(f)), p--);
                  for (; 0 < v - p; ) ((o = x(o)), v--);
                  for (; p--; ) {
                    if (f === o || (o !== null && f === o.alternate)) {
                      x = f;
                      break t;
                    }
                    ((f = x(f)), (o = x(o)));
                  }
                  x = null;
                }
              else x = null;
              (g !== null && ws(b, m, g, x, !1),
                A !== null && E !== null && ws(b, E, A, x, !0));
            }
          }
          e: {
            if (
              ((m = d ? Ol(d) : window),
              (g = m.nodeName && m.nodeName.toLowerCase()),
              g === "select" || (g === "input" && m.type === "file"))
            )
              var D = Ro;
            else if (qo(m))
              if (Sf) D = xg;
              else {
                D = vg;
                var j = bg;
              }
            else
              ((g = m.nodeName),
                !g ||
                g.toLowerCase() !== "input" ||
                (m.type !== "checkbox" && m.type !== "radio")
                  ? d && Wc(d.elementType) && (D = Ro)
                  : (D = zg));
            if (D && (D = D(e, d))) {
              xf(b, D, a, h);
              break e;
            }
            (j && j(e, m, d),
              e === "focusout" &&
                d &&
                m.type === "number" &&
                d.memoizedProps.value != null &&
                nc(m, "number", m.value));
          }
          switch (((j = d ? Ol(d) : window), e)) {
            case "focusin":
              (qo(j) || j.contentEditable === "true") &&
                ((Ra = j), (rc = d), (Cl = null));
              break;
            case "focusout":
              Cl = rc = Ra = null;
              break;
            case "mousedown":
              oc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((oc = !1), Go(b, a, h));
              break;
            case "selectionchange":
              if (jg) break;
            case "keydown":
            case "keyup":
              Go(b, a, h);
          }
          var y;
          if (Ic)
            e: {
              switch (e) {
                case "compositionstart":
                  var S = "onCompositionStart";
                  break e;
                case "compositionend":
                  S = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  S = "onCompositionUpdate";
                  break e;
              }
              S = void 0;
            }
          else
            qa
              ? vf(e, a) && (S = "onCompositionEnd")
              : e === "keydown" &&
                a.keyCode === 229 &&
                (S = "onCompositionStart");
          (S &&
            (bf &&
              a.locale !== "ko" &&
              (qa || S !== "onCompositionStart"
                ? S === "onCompositionEnd" && qa && (y = yf())
                : ((qt = h),
                  ($c = "value" in qt ? qt.value : qt.textContent),
                  (qa = !0))),
            (j = kn(d, S)),
            0 < j.length &&
              ((S = new _o(S, e, null, a, h)),
              b.push({ event: S, listeners: j }),
              y ? (S.data = y) : ((y = zf(a)), y !== null && (S.data = y)))),
            (y = pg ? mg(e, a) : gg(e, a)) &&
              ((S = kn(d, "onBeforeInput")),
              0 < S.length &&
                ((j = new _o("onBeforeInput", "beforeinput", null, a, h)),
                b.push({ event: j, listeners: S }),
                (j.data = y))),
            uh(b, e, d, a, h));
        }
        hp(b, t);
      });
    }
    function ai(e, t, a) {
      return { instance: e, listener: t, currentTarget: a };
    }
    function kn(e, t) {
      for (var a = t + "Capture", l = []; e !== null; ) {
        var i = e,
          n = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            n === null ||
            ((i = Kl(e, a)),
            i != null && l.unshift(ai(e, i, n)),
            (i = Kl(e, t)),
            i != null && l.push(ai(e, i, n))),
          e.tag === 3)
        )
          return l;
        e = e.return;
      }
      return [];
    }
    function rh(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function ws(e, t, a, l, i) {
      for (var n = t._reactName, u = []; a !== null && a !== l; ) {
        var c = a,
          r = c.alternate,
          d = c.stateNode;
        if (((c = c.tag), r !== null && r === l)) break;
        ((c !== 5 && c !== 26 && c !== 27) ||
          d === null ||
          ((r = d),
          i
            ? ((d = Kl(a, n)), d != null && u.unshift(ai(a, d, r)))
            : i || ((d = Kl(a, n)), d != null && u.push(ai(a, d, r)))),
          (a = a.return));
      }
      u.length !== 0 && e.push({ event: t, listeners: u });
    }
    var oh = /\r\n?/g,
      sh = /\u0000|\uFFFD/g;
    function ks(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          oh,
          `
`,
        )
        .replace(sh, "");
    }
    function bp(e, t) {
      return ((t = ks(t)), ks(e) === t);
    }
    function B(e, t, a, l, i, n) {
      switch (a) {
        case "children":
          typeof l == "string"
            ? t === "body" || (t === "textarea" && l === "") || el(e, l)
            : (typeof l == "number" || typeof l == "bigint") &&
              t !== "body" &&
              el(e, "" + l);
          break;
        case "className":
          Mi(e, "class", l);
          break;
        case "tabIndex":
          Mi(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Mi(e, a, l);
          break;
        case "style":
          gf(e, l, n);
          break;
        case "data":
          if (t !== "object") {
            Mi(e, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (t !== "a" || a !== "href")) {
            e.removeAttribute(a);
            break;
          }
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "symbol" ||
            typeof l == "boolean"
          ) {
            e.removeAttribute(a);
            break;
          }
          ((l = Xi("" + l)), e.setAttribute(a, l));
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            e.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof n == "function" &&
              (a === "formAction"
                ? (t !== "input" && B(e, t, "name", i.name, i, null),
                  B(e, t, "formEncType", i.formEncType, i, null),
                  B(e, t, "formMethod", i.formMethod, i, null),
                  B(e, t, "formTarget", i.formTarget, i, null))
                : (B(e, t, "encType", i.encType, i, null),
                  B(e, t, "method", i.method, i, null),
                  B(e, t, "target", i.target, i, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(a);
            break;
          }
          ((l = Xi("" + l)), e.setAttribute(a, l));
          break;
        case "onClick":
          l != null && (e.onclick = ht);
          break;
        case "onScroll":
          l != null && N("scroll", e);
          break;
        case "onScrollEnd":
          l != null && N("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(z(61));
            if (((a = l.__html), a != null)) {
              if (i.children != null) throw Error(z(60));
              e.innerHTML = a;
            }
          }
          break;
        case "multiple":
          e.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          e.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "boolean" ||
            typeof l == "symbol"
          ) {
            e.removeAttribute("xlink:href");
            break;
          }
          ((a = Xi("" + l)),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol"
            ? e.setAttribute(a, "" + l)
            : e.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol"
            ? e.setAttribute(a, "")
            : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          l === !0
            ? e.setAttribute(a, "")
            : l !== !1 &&
                l != null &&
                typeof l != "function" &&
                typeof l != "symbol"
              ? e.setAttribute(a, l)
              : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
            ? e.setAttribute(a, l)
            : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          isNaN(l)
            ? e.removeAttribute(a)
            : e.setAttribute(a, l);
          break;
        case "popover":
          (N("beforetoggle", e), N("toggle", e), Qi(e, "popover", l));
          break;
        case "xlinkActuate":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          rt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          rt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          rt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          rt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          Qi(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")) &&
            ((a = Bm.get(a) || a), Qi(e, a, l));
      }
    }
    function _c(e, t, a, l, i, n) {
      switch (a) {
        case "style":
          gf(e, l, n);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(z(61));
            if (((a = l.__html), a != null)) {
              if (i.children != null) throw Error(z(60));
              e.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof l == "string"
            ? el(e, l)
            : (typeof l == "number" || typeof l == "bigint") && el(e, "" + l);
          break;
        case "onScroll":
          l != null && N("scroll", e);
          break;
        case "onScrollEnd":
          l != null && N("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = ht);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!of.hasOwnProperty(a))
            e: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((i = a.endsWith("Capture")),
                (t = a.slice(2, i ? a.length - 7 : void 0)),
                (n = e[Ee] || null),
                (n = n != null ? n[a] : null),
                typeof n == "function" && e.removeEventListener(t, n, i),
                typeof l == "function")
              ) {
                (typeof n != "function" &&
                  n !== null &&
                  (a in e
                    ? (e[a] = null)
                    : e.hasAttribute(a) && e.removeAttribute(a)),
                  e.addEventListener(t, l, i));
                break e;
              }
              a in e
                ? (e[a] = l)
                : l === !0
                  ? e.setAttribute(a, "")
                  : Qi(e, a, l);
            }
      }
    }
    function me(e, t, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (N("error", e), N("load", e));
          var l = !1,
            i = !1,
            n;
          for (n in a)
            if (a.hasOwnProperty(n)) {
              var u = a[n];
              if (u != null)
                switch (n) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    i = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(z(137, t));
                  default:
                    B(e, t, n, u, a, null);
                }
            }
          (i && B(e, t, "srcSet", a.srcSet, a, null),
            l && B(e, t, "src", a.src, a, null));
          return;
        case "input":
          N("invalid", e);
          var c = (n = u = i = null),
            r = null,
            d = null;
          for (l in a)
            if (a.hasOwnProperty(l)) {
              var h = a[l];
              if (h != null)
                switch (l) {
                  case "name":
                    i = h;
                    break;
                  case "type":
                    u = h;
                    break;
                  case "checked":
                    r = h;
                    break;
                  case "defaultChecked":
                    d = h;
                    break;
                  case "value":
                    n = h;
                    break;
                  case "defaultValue":
                    c = h;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (h != null) throw Error(z(137, t));
                    break;
                  default:
                    B(e, t, l, h, a, null);
                }
            }
          df(e, n, c, r, d, u, i, !1);
          return;
        case "select":
          (N("invalid", e), (l = u = n = null));
          for (i in a)
            if (a.hasOwnProperty(i) && ((c = a[i]), c != null))
              switch (i) {
                case "value":
                  n = c;
                  break;
                case "defaultValue":
                  u = c;
                  break;
                case "multiple":
                  l = c;
                default:
                  B(e, t, i, c, a, null);
              }
          ((t = n),
            (a = u),
            (e.multiple = !!l),
            t != null ? Va(e, !!l, t, !1) : a != null && Va(e, !!l, a, !0));
          return;
        case "textarea":
          (N("invalid", e), (n = i = l = null));
          for (u in a)
            if (a.hasOwnProperty(u) && ((c = a[u]), c != null))
              switch (u) {
                case "value":
                  l = c;
                  break;
                case "defaultValue":
                  i = c;
                  break;
                case "children":
                  n = c;
                  break;
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(z(91));
                  break;
                default:
                  B(e, t, u, c, a, null);
              }
          mf(e, l, i, n);
          return;
        case "option":
          for (r in a)
            a.hasOwnProperty(r) &&
              ((l = a[r]), l != null) &&
              (r === "selected"
                ? (e.selected =
                    l && typeof l != "function" && typeof l != "symbol")
                : B(e, t, r, l, a, null));
          return;
        case "dialog":
          (N("beforetoggle", e), N("toggle", e), N("cancel", e), N("close", e));
          break;
        case "iframe":
        case "object":
          N("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < ti.length; l++) N(ti[l], e);
          break;
        case "image":
          (N("error", e), N("load", e));
          break;
        case "details":
          N("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          (N("error", e), N("load", e));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (d in a)
            if (a.hasOwnProperty(d) && ((l = a[d]), l != null))
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(z(137, t));
                default:
                  B(e, t, d, l, a, null);
              }
          return;
        default:
          if (Wc(t)) {
            for (h in a)
              a.hasOwnProperty(h) &&
                ((l = a[h]), l !== void 0 && _c(e, t, h, l, a, void 0));
            return;
          }
      }
      for (c in a)
        a.hasOwnProperty(c) &&
          ((l = a[c]), l != null && B(e, t, c, l, a, null));
    }
    function fh(e, t, a, l) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var i = null,
            n = null,
            u = null,
            c = null,
            r = null,
            d = null,
            h = null;
          for (g in a) {
            var b = a[g];
            if (a.hasOwnProperty(g) && b != null)
              switch (g) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  r = b;
                default:
                  l.hasOwnProperty(g) || B(e, t, g, null, l, b);
              }
          }
          for (var m in l) {
            var g = l[m];
            if (((b = a[m]), l.hasOwnProperty(m) && (g != null || b != null)))
              switch (m) {
                case "type":
                  n = g;
                  break;
                case "name":
                  i = g;
                  break;
                case "checked":
                  d = g;
                  break;
                case "defaultChecked":
                  h = g;
                  break;
                case "value":
                  u = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(z(137, t));
                  break;
                default:
                  g !== b && B(e, t, m, g, l, b);
              }
          }
          ic(e, u, c, r, d, h, n, i);
          return;
        case "select":
          g = u = c = m = null;
          for (n in a)
            if (((r = a[n]), a.hasOwnProperty(n) && r != null))
              switch (n) {
                case "value":
                  break;
                case "multiple":
                  g = r;
                default:
                  l.hasOwnProperty(n) || B(e, t, n, null, l, r);
              }
          for (i in l)
            if (
              ((n = l[i]),
              (r = a[i]),
              l.hasOwnProperty(i) && (n != null || r != null))
            )
              switch (i) {
                case "value":
                  m = n;
                  break;
                case "defaultValue":
                  c = n;
                  break;
                case "multiple":
                  u = n;
                default:
                  n !== r && B(e, t, i, n, l, r);
              }
          ((t = c),
            (a = u),
            (l = g),
            m != null
              ? Va(e, !!a, m, !1)
              : !!l != !!a &&
                (t != null ? Va(e, !!a, t, !0) : Va(e, !!a, a ? [] : "", !1)));
          return;
        case "textarea":
          g = m = null;
          for (c in a)
            if (
              ((i = a[c]),
              a.hasOwnProperty(c) && i != null && !l.hasOwnProperty(c))
            )
              switch (c) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  B(e, t, c, null, l, i);
              }
          for (u in l)
            if (
              ((i = l[u]),
              (n = a[u]),
              l.hasOwnProperty(u) && (i != null || n != null))
            )
              switch (u) {
                case "value":
                  m = i;
                  break;
                case "defaultValue":
                  g = i;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (i != null) throw Error(z(91));
                  break;
                default:
                  i !== n && B(e, t, u, i, l, n);
              }
          pf(e, m, g);
          return;
        case "option":
          for (var A in a)
            ((m = a[A]),
              a.hasOwnProperty(A) &&
                m != null &&
                !l.hasOwnProperty(A) &&
                (A === "selected"
                  ? (e.selected = !1)
                  : B(e, t, A, null, l, m)));
          for (r in l)
            ((m = l[r]),
              (g = a[r]),
              l.hasOwnProperty(r) &&
                m !== g &&
                (m != null || g != null) &&
                (r === "selected"
                  ? (e.selected =
                      m && typeof m != "function" && typeof m != "symbol")
                  : B(e, t, r, m, l, g)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var x in a)
            ((m = a[x]),
              a.hasOwnProperty(x) &&
                m != null &&
                !l.hasOwnProperty(x) &&
                B(e, t, x, null, l, m));
          for (d in l)
            if (
              ((m = l[d]),
              (g = a[d]),
              l.hasOwnProperty(d) && m !== g && (m != null || g != null))
            )
              switch (d) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(z(137, t));
                  break;
                default:
                  B(e, t, d, m, l, g);
              }
          return;
        default:
          if (Wc(t)) {
            for (var E in a)
              ((m = a[E]),
                a.hasOwnProperty(E) &&
                  m !== void 0 &&
                  !l.hasOwnProperty(E) &&
                  _c(e, t, E, void 0, l, m));
            for (h in l)
              ((m = l[h]),
                (g = a[h]),
                !l.hasOwnProperty(h) ||
                  m === g ||
                  (m === void 0 && g === void 0) ||
                  _c(e, t, h, m, l, g));
            return;
          }
      }
      for (var f in a)
        ((m = a[f]),
          a.hasOwnProperty(f) &&
            m != null &&
            !l.hasOwnProperty(f) &&
            B(e, t, f, null, l, m));
      for (b in l)
        ((m = l[b]),
          (g = a[b]),
          !l.hasOwnProperty(b) ||
            m === g ||
            (m == null && g == null) ||
            B(e, t, b, m, l, g));
    }
    function Ts(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function dh() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0;
          l < a.length;
          l++
        ) {
          var i = a[l],
            n = i.transferSize,
            u = i.initiatorType,
            c = i.duration;
          if (n && c && Ts(u)) {
            for (u = 0, c = i.responseEnd, l += 1; l < a.length; l++) {
              var r = a[l],
                d = r.startTime;
              if (d > c) break;
              var h = r.transferSize,
                b = r.initiatorType;
              h &&
                Ts(b) &&
                ((r = r.responseEnd),
                (u += h * (r < c ? 1 : (c - d) / (r - d))));
            }
            if ((--l, (t += (8 * (n + u)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == "number")
        ? e
        : 5;
    }
    var Uc = null,
      Cc = null;
    function Tn(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Ms(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function vp(e, t) {
      if (e === 0)
        switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === "foreignObject" ? 0 : e;
    }
    function Hc(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Vu = null;
    function ph() {
      var e = window.event;
      return e && e.type === "popstate"
        ? e === Vu
          ? !1
          : ((Vu = e), !0)
        : ((Vu = null), !1);
    }
    var zp = typeof setTimeout == "function" ? setTimeout : void 0,
      mh = typeof clearTimeout == "function" ? clearTimeout : void 0,
      Os = typeof Promise == "function" ? Promise : void 0,
      gh =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof Os < "u"
            ? function (e) {
                return Os.resolve(null).then(e).catch(hh);
              }
            : zp;
    function hh(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function ta(e) {
      return e === "head";
    }
    function Ds(e, t) {
      var a = t,
        l = 0;
      do {
        var i = a.nextSibling;
        if ((e.removeChild(a), i && i.nodeType === 8))
          if (((a = i.data), a === "/$" || a === "/&")) {
            if (l === 0) {
              (e.removeChild(i), rl(t));
              return;
            }
            l--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            l++;
          else if (a === "html") Zl(e.ownerDocument.documentElement);
          else if (a === "head") {
            ((a = e.ownerDocument.head), Zl(a));
            for (var n = a.firstChild; n; ) {
              var u = n.nextSibling,
                c = n.nodeName;
              (n[si] ||
                c === "SCRIPT" ||
                c === "STYLE" ||
                (c === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(n),
                (n = u));
            }
          } else a === "body" && Zl(e.ownerDocument.body);
        a = i;
      } while (a);
      rl(t);
    }
    function Ns(e, t) {
      var a = e;
      e = 0;
      do {
        var l = a.nextSibling;
        if (
          (a.nodeType === 1
            ? t
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (t
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          l && l.nodeType === 8)
        )
          if (((a = l.data), a === "/$")) {
            if (e === 0) break;
            e--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
        a = l;
      } while (a);
    }
    function qc(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (((t = t.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (qc(a), Jc(a));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function yh(e, t, a, l) {
      for (; e.nodeType === 1; ) {
        var i = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (l) {
          if (!e[si])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (
                  ((n = e.getAttribute("rel")),
                  n === "stylesheet" && e.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  n !== i.rel ||
                  e.getAttribute("href") !==
                    (i.href == null || i.href === "" ? null : i.href) ||
                  e.getAttribute("crossorigin") !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute("title") !== (i.title == null ? null : i.title)
                )
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (
                  ((n = e.getAttribute("src")),
                  (n !== (i.src == null ? null : i.src) ||
                    e.getAttribute("type") !==
                      (i.type == null ? null : i.type) ||
                    e.getAttribute("crossorigin") !==
                      (i.crossOrigin == null ? null : i.crossOrigin)) &&
                    n &&
                    e.hasAttribute("async") &&
                    !e.hasAttribute("itemprop"))
                )
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          var n = i.name == null ? null : "" + i.name;
          if (i.type === "hidden" && e.getAttribute("name") === n) return e;
        } else return e;
        if (((e = Ke(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function bh(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !a) ||
          ((e = Ke(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function xp(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !t) ||
          ((e = Ke(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function Rc(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Lc(e) {
      return (
        e.data === "$!" ||
        (e.data === "$?" && e.ownerDocument.readyState !== "loading")
      );
    }
    function vh(e, t) {
      var a = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || a.readyState !== "loading") t();
      else {
        var l = function () {
          (t(), a.removeEventListener("DOMContentLoaded", l));
        };
        (a.addEventListener("DOMContentLoaded", l), (e._reactRetry = l));
      }
    }
    function Ke(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return e;
    }
    var Bc = null;
    function _s(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return Ke(e.nextSibling);
            t--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Us(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (t === 0) return e;
            t--;
          } else (a !== "/$" && a !== "/&") || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function Sp(e, t, a) {
      switch (((t = Tn(a)), e)) {
        case "html":
          if (((e = t.documentElement), !e)) throw Error(z(452));
          return e;
        case "head":
          if (((e = t.head), !e)) throw Error(z(453));
          return e;
        case "body":
          if (((e = t.body), !e)) throw Error(z(454));
          return e;
        default:
          throw Error(z(451));
      }
    }
    function Zl(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Jc(e);
    }
    var Je = new Map(),
      Cs = new Set();
    function Mn(e) {
      return typeof e.getRootNode == "function"
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var wt = q.d;
    q.d = { f: zh, r: xh, D: Sh, C: jh, L: Ah, m: Eh, X: kh, S: wh, M: Th };
    function zh() {
      var e = wt.f(),
        t = Vn();
      return e || t;
    }
    function xh(e) {
      var t = sl(e);
      t !== null && t.tag === 5 && t.type === "form" ? gd(t) : wt.r(e);
    }
    var ml = typeof document > "u" ? null : document;
    function jp(e, t, a) {
      var l = ml;
      if (l && typeof t == "string" && t) {
        var i = Qe(t);
        ((i = 'link[rel="' + e + '"][href="' + i + '"]'),
          typeof a == "string" && (i += '[crossorigin="' + a + '"]'),
          Cs.has(i) ||
            (Cs.add(i),
            (e = { rel: e, crossOrigin: a, href: t }),
            l.querySelector(i) === null &&
              ((t = l.createElement("link")),
              me(t, "link", e),
              re(t),
              l.head.appendChild(t))));
      }
    }
    function Sh(e) {
      (wt.D(e), jp("dns-prefetch", e, null));
    }
    function jh(e, t) {
      (wt.C(e, t), jp("preconnect", e, t));
    }
    function Ah(e, t, a) {
      wt.L(e, t, a);
      var l = ml;
      if (l && e && t) {
        var i = 'link[rel="preload"][as="' + Qe(t) + '"]';
        t === "image" && a && a.imageSrcSet
          ? ((i += '[imagesrcset="' + Qe(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (i += '[imagesizes="' + Qe(a.imageSizes) + '"]'))
          : (i += '[href="' + Qe(e) + '"]');
        var n = i;
        switch (t) {
          case "style":
            n = cl(e);
            break;
          case "script":
            n = gl(e);
        }
        Je.has(n) ||
          ((e = K(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : e,
              as: t,
            },
            a,
          )),
          Je.set(n, e),
          l.querySelector(i) !== null ||
            (t === "style" && l.querySelector(hi(n))) ||
            (t === "script" && l.querySelector(yi(n))) ||
            ((t = l.createElement("link")),
            me(t, "link", e),
            re(t),
            l.head.appendChild(t)));
      }
    }
    function Eh(e, t) {
      wt.m(e, t);
      var a = ml;
      if (a && e) {
        var l = t && typeof t.as == "string" ? t.as : "script",
          i =
            'link[rel="modulepreload"][as="' +
            Qe(l) +
            '"][href="' +
            Qe(e) +
            '"]',
          n = i;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            n = gl(e);
        }
        if (
          !Je.has(n) &&
          ((e = K({ rel: "modulepreload", href: e }, t)),
          Je.set(n, e),
          a.querySelector(i) === null)
        ) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(yi(n))) return;
          }
          ((l = a.createElement("link")),
            me(l, "link", e),
            re(l),
            a.head.appendChild(l));
        }
      }
    }
    function wh(e, t, a) {
      wt.S(e, t, a);
      var l = ml;
      if (l && e) {
        var i = Za(l).hoistableStyles,
          n = cl(e);
        t = t || "default";
        var u = i.get(n);
        if (!u) {
          var c = { loading: 0, preload: null };
          if ((u = l.querySelector(hi(n)))) c.loading = 5;
          else {
            ((e = K({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
              (a = Je.get(n)) && _r(e, a));
            var r = (u = l.createElement("link"));
            (re(r),
              me(r, "link", e),
              (r._p = new Promise(function (d, h) {
                ((r.onload = d), (r.onerror = h));
              })),
              r.addEventListener("load", function () {
                c.loading |= 1;
              }),
              r.addEventListener("error", function () {
                c.loading |= 2;
              }),
              (c.loading |= 4),
              en(u, t, l));
          }
          ((u = { type: "stylesheet", instance: u, count: 1, state: c }),
            i.set(n, u));
        }
      }
    }
    function kh(e, t) {
      wt.X(e, t);
      var a = ml;
      if (a && e) {
        var l = Za(a).hoistableScripts,
          i = gl(e),
          n = l.get(i);
        n ||
          ((n = a.querySelector(yi(i))),
          n ||
            ((e = K({ src: e, async: !0 }, t)),
            (t = Je.get(i)) && Ur(e, t),
            (n = a.createElement("script")),
            re(n),
            me(n, "link", e),
            a.head.appendChild(n)),
          (n = { type: "script", instance: n, count: 1, state: null }),
          l.set(i, n));
      }
    }
    function Th(e, t) {
      wt.M(e, t);
      var a = ml;
      if (a && e) {
        var l = Za(a).hoistableScripts,
          i = gl(e),
          n = l.get(i);
        n ||
          ((n = a.querySelector(yi(i))),
          n ||
            ((e = K({ src: e, async: !0, type: "module" }, t)),
            (t = Je.get(i)) && Ur(e, t),
            (n = a.createElement("script")),
            re(n),
            me(n, "link", e),
            a.head.appendChild(n)),
          (n = { type: "script", instance: n, count: 1, state: null }),
          l.set(i, n));
      }
    }
    function Hs(e, t, a, l) {
      var i = (i = Yt.current) ? Mn(i) : null;
      if (!i) throw Error(z(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((t = cl(a.href)),
              (a = Za(i).hoistableStyles),
              (l = a.get(t)),
              l ||
                ((l = { type: "style", instance: null, count: 0, state: null }),
                a.set(t, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            e = cl(a.href);
            var n = Za(i).hoistableStyles,
              u = n.get(e);
            if (
              (u ||
                ((i = i.ownerDocument || i),
                (u = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                n.set(e, u),
                (n = i.querySelector(hi(e))) &&
                  !n._p &&
                  ((u.instance = n), (u.state.loading = 5)),
                Je.has(e) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  Je.set(e, a),
                  n || Mh(i, e, a, u.state))),
              t && l === null)
            )
              throw Error(z(528, ""));
            return u;
          }
          if (t && l !== null) throw Error(z(529, ""));
          return null;
        case "script":
          return (
            (t = a.async),
            (a = a.src),
            typeof a == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((t = gl(a)),
                (a = Za(i).hoistableScripts),
                (l = a.get(t)),
                l ||
                  ((l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(t, l)),
                l)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(z(444, e));
      }
    }
    function cl(e) {
      return 'href="' + Qe(e) + '"';
    }
    function hi(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function Ap(e) {
      return K({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Mh(e, t, a, l) {
      e.querySelector('link[rel="preload"][as="style"][' + t + "]")
        ? (l.loading = 1)
        : ((t = e.createElement("link")),
          (l.preload = t),
          t.addEventListener("load", function () {
            return (l.loading |= 1);
          }),
          t.addEventListener("error", function () {
            return (l.loading |= 2);
          }),
          me(t, "link", a),
          re(t),
          e.head.appendChild(t));
    }
    function gl(e) {
      return '[src="' + Qe(e) + '"]';
    }
    function yi(e) {
      return "script[async]" + e;
    }
    function qs(e, t, a) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var l = e.querySelector('style[data-href~="' + Qe(a.href) + '"]');
            if (l) return ((t.instance = l), re(l), l);
            var i = K({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (l = (e.ownerDocument || e).createElement("style")),
              re(l),
              me(l, "style", i),
              en(l, a.precedence, e),
              (t.instance = l)
            );
          case "stylesheet":
            i = cl(a.href);
            var n = e.querySelector(hi(i));
            if (n) return ((t.state.loading |= 4), (t.instance = n), re(n), n);
            ((l = Ap(a)),
              (i = Je.get(i)) && _r(l, i),
              (n = (e.ownerDocument || e).createElement("link")),
              re(n));
            var u = n;
            return (
              (u._p = new Promise(function (c, r) {
                ((u.onload = c), (u.onerror = r));
              })),
              me(n, "link", l),
              (t.state.loading |= 4),
              en(n, a.precedence, e),
              (t.instance = n)
            );
          case "script":
            return (
              (n = gl(a.src)),
              (i = e.querySelector(yi(n)))
                ? ((t.instance = i), re(i), i)
                : ((l = a),
                  (i = Je.get(n)) && ((l = K({}, a)), Ur(l, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement("script")),
                  re(i),
                  me(i, "link", l),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case "void":
            return null;
          default:
            throw Error(z(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((l = t.instance), (t.state.loading |= 4), en(l, a.precedence, e));
      return t.instance;
    }
    function en(e, t, a) {
      for (
        var l = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          i = l.length ? l[l.length - 1] : null,
          n = i,
          u = 0;
        u < l.length;
        u++
      ) {
        var c = l[u];
        if (c.dataset.precedence === t) n = c;
        else if (n !== i) break;
      }
      n
        ? n.parentNode.insertBefore(e, n.nextSibling)
        : ((t = a.nodeType === 9 ? a.head : a),
          t.insertBefore(e, t.firstChild));
    }
    function _r(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title));
    }
    function Ur(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity));
    }
    var tn = null;
    function Rs(e, t, a) {
      if (tn === null) {
        var l = new Map(),
          i = (tn = new Map());
        i.set(a, l);
      } else ((i = tn), (l = i.get(a)), l || ((l = new Map()), i.set(a, l)));
      if (l.has(e)) return l;
      for (
        l.set(e, null), a = a.getElementsByTagName(e), i = 0;
        i < a.length;
        i++
      ) {
        var n = a[i];
        if (
          !(
            n[si] ||
            n[fe] ||
            (e === "link" && n.getAttribute("rel") === "stylesheet")
          ) &&
          n.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var u = n.getAttribute(t) || "";
          u = e + u;
          var c = l.get(u);
          c ? c.push(n) : l.set(u, [n]);
        }
      }
      return l;
    }
    function Ls(e, t, a) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          a,
          t === "title" ? e.querySelector("head > title") : null,
        ));
    }
    function Oh(e, t, a) {
      if (a === 1 || t.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          return t.rel === "stylesheet"
            ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
            : !0;
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function Ep(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Dh(e, t, a, l) {
      if (
        a.type === "stylesheet" &&
        (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var i = cl(l.href),
            n = t.querySelector(hi(i));
          if (n) {
            ((t = n._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (e.count++, (e = On.bind(e)), t.then(e, e)),
              (a.state.loading |= 4),
              (a.instance = n),
              re(n));
            return;
          }
          ((n = t.ownerDocument || t),
            (l = Ap(l)),
            (i = Je.get(i)) && _r(l, i),
            (n = n.createElement("link")),
            re(n));
          var u = n;
          ((u._p = new Promise(function (c, r) {
            ((u.onload = c), (u.onerror = r));
          })),
            me(n, "link", l),
            (a.instance = n));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(a, t),
          (t = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (e.count++,
            (a = On.bind(e)),
            t.addEventListener("load", a),
            t.addEventListener("error", a)));
      }
    }
    var Ku = 0;
    function Nh(e, t) {
      return (
        e.stylesheets && e.count === 0 && an(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (a) {
              var l = setTimeout(function () {
                if ((e.stylesheets && an(e, e.stylesheets), e.unsuspend)) {
                  var n = e.unsuspend;
                  ((e.unsuspend = null), n());
                }
              }, 6e4 + t);
              0 < e.imgBytes && Ku === 0 && (Ku = 62500 * dh());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && an(e, e.stylesheets), e.unsuspend))
                  ) {
                    var n = e.unsuspend;
                    ((e.unsuspend = null), n());
                  }
                },
                (e.imgBytes > Ku ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = a),
                function () {
                  ((e.unsuspend = null), clearTimeout(l), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function On() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) an(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Dn = null;
    function an(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Dn = new Map()),
          t.forEach(_h, e),
          (Dn = null),
          On.call(e)));
    }
    function _h(e, t) {
      if (!(t.state.loading & 4)) {
        var a = Dn.get(e);
        if (a) var l = a.get(null);
        else {
          ((a = new Map()), Dn.set(e, a));
          for (
            var i = e.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              n = 0;
            n < i.length;
            n++
          ) {
            var u = i[n];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") &&
              (a.set(u.dataset.precedence, u), (l = u));
          }
          l && a.set(null, l);
        }
        ((i = t.instance),
          (u = i.getAttribute("data-precedence")),
          (n = a.get(u) || l),
          n === l && a.set(null, i),
          a.set(u, i),
          this.count++,
          (l = On.bind(this)),
          i.addEventListener("load", l),
          i.addEventListener("error", l),
          n
            ? n.parentNode.insertBefore(i, n.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var li = {
      $$typeof: gt,
      Provider: null,
      Consumer: null,
      _currentValue: ra,
      _currentValue2: ra,
      _threadCount: 0,
    };
    function Uh(e, t, a, l, i, n, u, c, r) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = vu(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = vu(0)),
        (this.hiddenUpdates = vu(null)),
        (this.identifierPrefix = l),
        (this.onUncaughtError = i),
        (this.onCaughtError = n),
        (this.onRecoverableError = u),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = r),
        (this.incompleteTransitions = new Map()));
    }
    function wp(e, t, a, l, i, n, u, c, r, d, h, b) {
      return (
        (e = new Uh(e, t, a, u, r, d, h, b, c)),
        (t = 1),
        n === !0 && (t |= 24),
        (n = Oe(3, null, null, t)),
        (e.current = n),
        (n.stateNode = e),
        (t = ur()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (n.memoizedState = { element: l, isDehydrated: a, cache: t }),
        or(n),
        e
      );
    }
    function kp(e) {
      return e ? ((e = Ya), e) : Ya;
    }
    function Tp(e, t, a, l, i, n) {
      ((i = kp(i)),
        l.context === null ? (l.context = i) : (l.pendingContext = i),
        (l = Qt(t)),
        (l.payload = { element: a }),
        (n = n === void 0 ? null : n),
        n !== null && (l.callback = n),
        (a = Xt(e, l, t)),
        a !== null && (Ae(a, e, t), ql(a, e, t)));
    }
    function Bs(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function Cr(e, t) {
      (Bs(e, t), (e = e.alternate) && Bs(e, t));
    }
    function Mp(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = xa(e, 67108864);
        (t !== null && Ae(t, e, 67108864), Cr(e, 67108864));
      }
    }
    function Ys(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Ce();
        t = Vc(t);
        var a = xa(e, t);
        (a !== null && Ae(a, e, t), Cr(e, t));
      }
    }
    var Nn = !0;
    function Ch(e, t, a, l) {
      var i = k.T;
      k.T = null;
      var n = q.p;
      try {
        ((q.p = 2), Hr(e, t, a, l));
      } finally {
        ((q.p = n), (k.T = i));
      }
    }
    function Hh(e, t, a, l) {
      var i = k.T;
      k.T = null;
      var n = q.p;
      try {
        ((q.p = 8), Hr(e, t, a, l));
      } finally {
        ((q.p = n), (k.T = i));
      }
    }
    function Hr(e, t, a, l) {
      if (Nn) {
        var i = Yc(l);
        if (i === null) (Zu(e, t, l, _n, a), Gs(e, l));
        else if (Rh(i, e, t, a, l)) l.stopPropagation();
        else if ((Gs(e, l), t & 4 && -1 < qh.indexOf(e))) {
          for (; i !== null; ) {
            var n = sl(i);
            if (n !== null)
              switch (n.tag) {
                case 3:
                  if (
                    ((n = n.stateNode), n.current.memoizedState.isDehydrated)
                  ) {
                    var u = na(n.pendingLanes);
                    if (u !== 0) {
                      var c = n;
                      for (c.pendingLanes |= 2, c.entangledLanes |= 2; u; ) {
                        var r = 1 << (31 - Ue(u));
                        ((c.entanglements[1] |= r), (u &= ~r));
                      }
                      (nt(n), (H & 6) === 0 && ((Sn = Ne() + 500), gi(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((c = xa(n, 2)), c !== null && Ae(c, n, 2), Vn(), Cr(n, 2));
              }
            if (((n = Yc(l)), n === null && Zu(e, t, l, _n, a), n === i)) break;
            i = n;
          }
          i !== null && l.stopPropagation();
        } else Zu(e, t, l, null, a);
      }
    }
    function Yc(e) {
      return ((e = Fc(e)), qr(e));
    }
    var _n = null;
    function qr(e) {
      if (((_n = null), (e = Ca(e)), e !== null)) {
        var t = ui(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (((e = Js(t)), e !== null)) return e;
            e = null;
          } else if (a === 31) {
            if (((e = Ws(t)), e !== null)) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((_n = e), null);
    }
    function Op(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Am()) {
            case Is:
              return 2;
            case ef:
              return 8;
            case rn:
            case Em:
              return 32;
            case tf:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Gc = !1,
      Kt = null,
      Jt = null,
      Wt = null,
      ii = new Map(),
      ni = new Map(),
      Ct = [],
      qh =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Gs(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Kt = null;
          break;
        case "dragenter":
        case "dragleave":
          Jt = null;
          break;
        case "mouseover":
        case "mouseout":
          Wt = null;
          break;
        case "pointerover":
        case "pointerout":
          ii.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          ni.delete(t.pointerId);
      }
    }
    function wl(e, t, a, l, i, n) {
      return e === null || e.nativeEvent !== n
        ? ((e = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: l,
            nativeEvent: n,
            targetContainers: [i],
          }),
          t !== null && ((t = sl(t)), t !== null && Mp(t)),
          e)
        : ((e.eventSystemFlags |= l),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Rh(e, t, a, l, i) {
      switch (t) {
        case "focusin":
          return ((Kt = wl(Kt, e, t, a, l, i)), !0);
        case "dragenter":
          return ((Jt = wl(Jt, e, t, a, l, i)), !0);
        case "mouseover":
          return ((Wt = wl(Wt, e, t, a, l, i)), !0);
        case "pointerover":
          var n = i.pointerId;
          return (ii.set(n, wl(ii.get(n) || null, e, t, a, l, i)), !0);
        case "gotpointercapture":
          return (
            (n = i.pointerId),
            ni.set(n, wl(ni.get(n) || null, e, t, a, l, i)),
            !0
          );
      }
      return !1;
    }
    function Dp(e) {
      var t = Ca(e.target);
      if (t !== null) {
        var a = ui(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = Js(a)), t !== null)) {
              ((e.blockedOn = t),
                Eo(e.priority, function () {
                  Ys(a);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = Ws(a)), t !== null)) {
              ((e.blockedOn = t),
                Eo(e.priority, function () {
                  Ys(a);
                }));
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function ln(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = Yc(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var l = new a.constructor(a.type, a);
          ((uc = l), a.target.dispatchEvent(l), (uc = null));
        } else return ((t = sl(a)), t !== null && Mp(t), (e.blockedOn = a), !1);
        t.shift();
      }
      return !0;
    }
    function Qs(e, t, a) {
      ln(e) && a.delete(t);
    }
    function Lh() {
      ((Gc = !1),
        Kt !== null && ln(Kt) && (Kt = null),
        Jt !== null && ln(Jt) && (Jt = null),
        Wt !== null && ln(Wt) && (Wt = null),
        ii.forEach(Qs),
        ni.forEach(Qs));
    }
    function Yi(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        Gc ||
          ((Gc = !0),
          ue.unstable_scheduleCallback(ue.unstable_NormalPriority, Lh)));
    }
    var Gi = null;
    function Xs(e) {
      Gi !== e &&
        ((Gi = e),
        ue.unstable_scheduleCallback(ue.unstable_NormalPriority, function () {
          Gi === e && (Gi = null);
          for (var t = 0; t < e.length; t += 3) {
            var a = e[t],
              l = e[t + 1],
              i = e[t + 2];
            if (typeof l != "function") {
              if (qr(l || a) === null) continue;
              break;
            }
            var n = sl(a);
            n !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Sc(
                n,
                { pending: !0, data: i, method: a.method, action: l },
                l,
                i,
              ));
          }
        }));
    }
    function rl(e) {
      function t(r) {
        return Yi(r, e);
      }
      (Kt !== null && Yi(Kt, e),
        Jt !== null && Yi(Jt, e),
        Wt !== null && Yi(Wt, e),
        ii.forEach(t),
        ni.forEach(t));
      for (var a = 0; a < Ct.length; a++) {
        var l = Ct[a];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < Ct.length && ((a = Ct[0]), a.blockedOn === null); )
        (Dp(a), a.blockedOn === null && Ct.shift());
      if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
        for (l = 0; l < a.length; l += 3) {
          var i = a[l],
            n = a[l + 1],
            u = i[Ee] || null;
          if (typeof n == "function") u || Xs(a);
          else if (u) {
            var c = null;
            if (n && n.hasAttribute("formAction")) {
              if (((i = n), (u = n[Ee] || null))) c = u.formAction;
              else if (qr(i) !== null) continue;
            } else c = u.action;
            (typeof c == "function"
              ? (a[l + 1] = c)
              : (a.splice(l, 3), (l -= 3)),
              Xs(a));
          }
        }
    }
    function Np() {
      function e(n) {
        n.canIntercept &&
          n.info === "react-transition" &&
          n.intercept({
            handler: function () {
              return new Promise(function (u) {
                return (i = u);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), l || setTimeout(a, 20));
      }
      function a() {
        if (!l && !navigation.transition) {
          var n = navigation.currentEntry;
          n &&
            n.url != null &&
            navigation.navigate(n.url, {
              state: n.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var l = !1,
          i = null;
        return (
          navigation.addEventListener("navigate", e),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(a, 100),
          function () {
            ((l = !0),
              navigation.removeEventListener("navigate", e),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Rr(e) {
      this._internalRoot = e;
    }
    Wn.prototype.render = Rr.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(z(409));
      var a = t.current,
        l = Ce();
      Tp(a, l, e, t, null, null);
    };
    Wn.prototype.unmount = Rr.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (Tp(e.current, 2, null, e, null, null), Vn(), (t[ol] = null));
      }
    };
    function Wn(e) {
      this._internalRoot = e;
    }
    Wn.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = cf();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < Ct.length && t !== 0 && t < Ct[a].priority; a++);
        (Ct.splice(a, 0, e), a === 0 && Dp(e));
      }
    };
    var Zs = Vs.version;
    if (Zs !== "19.2.6") throw Error(z(527, Zs, "19.2.6"));
    q.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(z(188))
          : ((e = Object.keys(e).join(",")), Error(z(268, e)));
      return (
        (e = ym(t)),
        (e = e !== null ? Fs(e) : null),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var Bh = {
      bundleType: 0,
      version: "19.2.6",
      rendererPackageName: "react-dom",
      currentDispatcherRef: k,
      reconcilerVersion: "19.2.6",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((kl = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !kl.isDisabled && kl.supportsFiber)
    )
      try {
        ((ci = kl.inject(Bh)), (_e = kl));
      } catch {}
    var kl;
    Fn.createRoot = function (e, t) {
      if (!Ks(e)) throw Error(z(299));
      var a = !1,
        l = "",
        i = jd,
        n = Ad,
        u = Ed;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (n = t.onCaughtError),
          t.onRecoverableError !== void 0 && (u = t.onRecoverableError)),
        (t = wp(e, 1, !1, null, null, a, l, null, i, n, u, Np)),
        (e[ol] = t.current),
        Nr(e),
        new Rr(t)
      );
    };
    Fn.hydrateRoot = function (e, t, a) {
      if (!Ks(e)) throw Error(z(299));
      var l = !1,
        i = "",
        n = jd,
        u = Ad,
        c = Ed,
        r = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (l = !0),
          a.identifierPrefix !== void 0 && (i = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (n = a.onUncaughtError),
          a.onCaughtError !== void 0 && (u = a.onCaughtError),
          a.onRecoverableError !== void 0 && (c = a.onRecoverableError),
          a.formState !== void 0 && (r = a.formState)),
        (t = wp(e, 1, !0, t, a ?? null, l, i, r, n, u, c, Np)),
        (t.context = kp(null)),
        (a = t.current),
        (l = Ce()),
        (l = Vc(l)),
        (i = Qt(l)),
        (i.callback = null),
        Xt(a, i, l),
        (a = l),
        (t.current.lanes = a),
        oi(t, a),
        nt(t),
        (e[ol] = t.current),
        Nr(e),
        new Wn(t)
      );
    };
    Fn.version = "19.2.6";
  });
  var Hp = Pe((Ph, Cp) => {
    "use strict";
    function Up() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Up);
        } catch (e) {
          console.error(e);
        }
    }
    (Up(), (Cp.exports = _p()));
  });
  var Lp = Pe((Pn) => {
    "use strict";
    var Yh = Symbol.for("react.transitional.element"),
      Gh = Symbol.for("react.fragment");
    function Rp(e, t, a) {
      var l = null;
      if (
        (a !== void 0 && (l = "" + a),
        t.key !== void 0 && (l = "" + t.key),
        "key" in t)
      ) {
        a = {};
        for (var i in t) i !== "key" && (a[i] = t[i]);
      } else a = t;
      return (
        (t = a.ref),
        {
          $$typeof: Yh,
          type: e,
          key: l,
          ref: t !== void 0 ? t : null,
          props: a,
        }
      );
    }
    Pn.Fragment = Gh;
    Pn.jsx = Rp;
    Pn.jsxs = Rp;
  });
  var vi = Pe((a0, Bp) => {
    "use strict";
    Bp.exports = Lp();
  });
  var Yp = aa(hl(), 1),
    Gp = aa(Hp(), 1);
  var ke = aa(hl(), 1);
  var kt = {
      email: "Jaroslaw.Pluschke@synaptron.ch",
      phone: "+41 76 512 28 51",
      address: ["SYNAPTRON GmbH", "Etzelstrasse 51b", "8840 Einsiedeln"],
    },
    Lr = { de: "Deutsch", en: "English", pl: "Polski", sq: "Shqip" },
    $n = {
      de: {
        chapters: [
          "Klarheit",
          "Leistungen",
          "Arbeitsweise",
          "Kontakt",
          "Rechtliches",
        ],
        nav: ["Leistungen", "Arbeitsweise", "Kontakt", "Rechtliches"],
        hero: {
          eyebrow: "Operative Beratung f\xFCr regulierte Industrien",
          title: "Komplexit\xE4t braucht",
          accent: "Klarheit.",
          sub: "Strategie \xB7 Technik \xB7 Qualit\xE4t \xB7 Umsetzung",
          cta: "Synaptron entdecken",
        },
        services: {
          eyebrow: "01 / Leistungsfelder",
          title: `Wo wir Verantwortung
\xFCbernehmen.`,
          intro:
            "Vier klar definierte Leistungsbereiche \u2013 vom kritischen Ausgangszustand bis zum belastbaren Ergebnis.",
          open: "Leistungsprofil \xF6ffnen",
          note: "Synaptron verbindet technische Tiefe mit operativer Verantwortung. Wir beraten nicht nur \u2013 wir f\xFChren die Umsetzung bis zur nachweisbaren Wirkung.",
          dialog: [
            "Leistungsprofil",
            "Typische Situation",
            "Unser Mandat",
            "Konkrete Leistungen",
            "Ergebnis f\xFCr den Kunden",
            "Ausgew\xE4hlte Expertise",
            "Mandat besprechen",
            "Leistungsprofil schlie\xDFen",
          ],
          items: [
            {
              title: "Quality & Compliance",
              teaser:
                "Managementsysteme stabilisieren. Regulatorische Risiken beherrschen.",
              situation:
                "Abweichungen kehren zur\xFCck, Kunden eskalieren oder ein Audit steht bevor. Dokumentation und operative Realit\xE4t ergeben kein belastbares Gesamtbild.",
              mandate:
                "Wir verbinden Managementsystem, Prozessrealit\xE4t, Nachweis und Verantwortung. Wir schlie\xDFen kritische L\xFCcken und f\xFChren die Organisation bis zur nachweisbaren Wirksamkeit.",
              services: [
                "QMS und IMS aufbauen, stabilisieren und weiterentwickeln",
                "Audits, CAPA, 8D und Wirksamkeitsnachweise f\xFChren",
                "Zertifizierungsreife f\xFCr ISO, IATF, MDR, FDA und Explosionsschutz herstellen",
              ],
              result:
                "Auditf\xE4hige Nachweise, beherrschte \xC4nderungen, geschlossene Abweichungen und dauerhaft reduzierte Qualit\xE4tskosten.",
              expertise:
                "ISO 9001 / 13485 \xB7 IATF 16949 \xB7 MDR / FDA \xB7 ATEX / IECEx \xB7 ISO/IEC 80079-34 \xB7 internationale Fabrik- und Lieferantenaudits",
            },
            {
              title: "Product & Industrialization",
              teaser: "Produkte und Prozesse sicher in die Serie bringen.",
              situation:
                "Anl\xE4ufe bleiben instabil, Fehler kehren zur\xFCck oder Freigaben beruhen auf Annahmen. Produktwissen, Prozessrisiko und Fertigungsrealit\xE4t sind nicht ausreichend verbunden.",
              mandate:
                "Wir f\xFChren Produkt- und Prozessrisiken vom Konzept bis zum stabilen Serienzustand \u2013 mit klaren Freigabekriterien, belastbarer Evidenz und kontrolliertem Hochlauf.",
              services: [
                "Industrialisierungs- und Anlaufprogramme operativ f\xFChren",
                "Produkt- und Prozessrisiken systematisch absichern",
                "Validierung, Prozessf\xE4higkeit und Serienfreigabe herstellen",
              ],
              result:
                "Robuste Prozesse, stabile Anl\xE4ufe, weniger Nacharbeit und Wiederholpr\xFCfung sowie belastbare Produkt- und Prozessfreigaben.",
              expertise:
                "APQP \xB7 PPAP \xB7 D-/P-FMEA \xB7 Control Plan \xB7 MSA \xB7 SPC \xB7 Validierung \xB7 Safe Launch \xB7 Mechatronik, Maschinen und Medizinprodukte",
            },
            {
              title: "Operational Excellence",
              teaser:
                "Verluste sichtbar machen. Prozesse nachhaltig stabilisieren.",
              situation:
                "Mehr Daten, Pr\xFCfungen und Meetings schaffen keine Klarheit. Nacharbeit, lokale Optimierung und uneinheitliche Standards verdecken die tats\xE4chliche Prozessleistung.",
              mandate:
                "Wir stellen einen belastbaren Referenzzustand her, machen Abweichungen sichtbar und verankern eine F\xFChrungsroutine, die Ursachen beseitigt statt Symptome zu verwalten.",
              services: [
                "Kernprozesse und operative Standards stabilisieren",
                "Leistungs- und Qualit\xE4tsverluste bis zur Ursache transparent machen",
                "Daily Management und kontinuierliche Verbesserung wirksam verankern",
              ],
              result:
                "H\xF6here Erstpassqualit\xE4t, geringere Qualit\xE4tskosten, stabile Abl\xE4ufe und eine Organisation, die Abweichungen selbstst\xE4ndig erkennt und l\xF6st.",
              expertise:
                "Standard Work \xB7 Lean / KVP \xB7 Wertstrom \xB7 First-Pass Integrity \xB7 Root-Cause Verification \xB7 LPA \xB7 visuelle Eskalation \xB7 digitale Transparenz",
            },
            {
              title: "Transformation & Interim",
              teaser:
                "Verantwortung \xFCbernehmen. Leistung stabilisieren. Ver\xE4nderung verankern.",
              situation:
                "Leistung und Kosten geraten unter Druck, Ma\xDFnahmen verlieren Wirkung oder die Organisation kann Ver\xE4nderung neben dem Tagesgesch\xE4ft nicht mehr zuverl\xE4ssig f\xFChren.",
              mandate:
                "Wir \xFCbernehmen operative F\xFChrungs- und Umsetzungsverantwortung, schaffen Priorit\xE4ten und Steuerungsf\xE4higkeit und \xFCbertragen die aufgebauten F\xE4higkeiten zur\xFCck in die Organisation.",
              services: [
                "Interim-F\xFChrung in kritischen betrieblichen Phasen \xFCbernehmen",
                "Turnaround, Restrukturierung und Transformation steuern",
                "Programme, Entscheidungen und Umsetzung verbindlich f\xFChren",
              ],
              result:
                "Stabilisierte Leistung, kontrollierte Kosten, schnellere Entscheidungen und nachhaltige Ver\xE4nderung ohne dauerhafte Beraterabh\xE4ngigkeit.",
              expertise:
                "30/60/90-Tage-Stabilisierung \xB7 PMO und Governance \xB7 Standortaufbau / -abbau \xB7 Kosten- und Wertlogik \xB7 internationale F\xFChrung \xB7 DE / EN / PL",
            },
          ],
        },
        approach: {
          eyebrow: "03 / Arbeitsweise",
          title: `Wir schaffen Wirkung.
Und hinterlassen F\xE4higkeit.`,
          intro:
            "Kein Paralleluniversum aus Berichten und Ma\xDFnahmen \u2013 sondern Ver\xE4nderung im realen Betrieb.",
          cta: "Ausgangslage besprechen",
          items: [
            [
              "Kl\xE4ren",
              "Wir gehen in den Prozess, trennen Beobachtung von Annahme und schaffen einen gemeinsamen, belastbaren Ausgangszustand.",
              "Das tats\xE4chliche Problem ist verstanden und eindeutig abgegrenzt.",
            ],
            [
              "Stabilisieren",
              "Wir sch\xFCtzen Kunde und Betrieb, ordnen Verantwortung und stellen eine verl\xE4ssliche Entscheidungs- und Umsetzungsroutine her.",
              "Der Betrieb wird wieder vorhersehbar und steuerbar.",
            ],
            [
              "Verbessern",
              "Wir beseitigen Ursachen, ver\xE4ndern Prozess und Organisation und best\xE4tigen die Wirkung anhand realer Ergebnisse.",
              "Die Verbesserung ist messbar \u2013 nicht nur beschlossen.",
            ],
            [
              "Verankern",
              "Wir \xFCberf\xFChren L\xF6sungen in Standards, F\xFChrungsroutinen und F\xE4higkeiten und geben die Verantwortung vollst\xE4ndig zur\xFCck.",
              "Die Organisation kann den erreichten Zustand selbst erhalten.",
            ],
          ],
        },
        contact: {
          eyebrow: "04 / Kontakt",
          overline: "Eine konkrete Herausforderung?",
          title: `Sprechen wir \xFCber
die Ausgangslage.`,
          cta: "Kontakt aufnehmen",
          direct: "Direkter Kontakt",
          place: "Einsiedeln \xB7 Schweiz",
        },
        legal: {
          eyebrow: "Rechtliches",
          title: `Unternehmen &
Rechtliches.`,
          tabs: ["Impressum", "Datenschutz", "AGB"],
          labels: [
            "Rechtstr\xE4ger",
            "Vertreten durch",
            "Registrierung",
            "Kontakt",
          ],
          representative: `Jaroslaw Lukas Pluschke
Gesellschafter und Gesch\xE4ftsf\xFChrer
mit Einzelzeichnungsberechtigung`,
          registration: `Handelsregister Kanton Schwyz
CH-130.4.035.924-0
UID: CHE-174.837.043`,
          privacy: [
            [
              "01 / Verantwortlicher",
              "SYNAPTRON GmbH, Etzelstrasse 51b, 8840 Einsiedeln, Schweiz. Anfragen an Jaroslaw.Pluschke@synaptron.ch.",
            ],
            [
              "02 / Websitezugriff",
              "Technisch k\xF6nnen IP-Adresse, Zeitpunkt, Ressource, Referrer, Browser und Betriebssystem zur Bereitstellung, Sicherheit und Fehlerdiagnose verarbeitet werden.",
            ],
            [
              "03 / Kontakt",
              "Mitgeteilte Angaben werden zur Beantwortung und Abwicklung der Kommunikation oder Gesch\xE4ftsbeziehung verarbeitet.",
            ],
            [
              "04 / Cookies & Analyse",
              "Keine Analyse- oder Werbetracker und keine nicht notwendigen Cookies. Kein Profiling und keine automatisierten Einzelentscheidungen.",
            ],
            [
              "05 / Dienstleister",
              "Hosting- und E-Mail-Dienstleister k\xF6nnen Daten im Auftrag verarbeiten. Bei Auslandsverarbeitung gelten die erforderlichen Schutzma\xDFnahmen.",
            ],
            [
              "06 / Rechte",
              "Personendaten werden zweckgebunden oder gesetzlich erforderlich gespeichert. Es gelten die gesetzlichen Auskunfts-, Berichtigungs-, L\xF6schungs- und Widerspruchsrechte.",
            ],
            [
              "07 / Sicherheit",
              "Wir setzen angemessene technische und organisatorische Ma\xDFnahmen ein. Stand: 1. August 2026.",
            ],
          ],
          termsIntro:
            "Allgemeine Geschäftsbedingungen der SYNAPTRON GmbH für Beratungs-, Projekt-, Interim-, Audit- und Sparringmandate mit Unternehmen und öffentlich-rechtlichen Organisationen.",
          termsVersion:
            "Gültig ab 5. August 2026 · Die deutsche Fassung ist rechtlich maßgebend.",
          terms: [
            [
              "01 / Geltungsbereich & Rangfolge",
              "Diese AGB gelten ausschließlich gegenüber Unternehmen und öffentlich-rechtlichen Organisationen. Sie werden Vertragsbestandteil, wenn im Angebot, Auftrag oder Mandatsvertrag auf sie verwiesen und vor Vertragsabschluss Zugang zu ihnen gewährt wird. Individuelle Vereinbarungen gehen diesen AGB vor. Abweichende Bedingungen des Auftraggebers gelten nur bei ausdrücklicher schriftlicher Anerkennung durch SYNAPTRON.",
            ],
            [
              "02 / Vertrag & Leistungsumfang",
              "Ein Vertrag entsteht durch Unterzeichnung, schriftliche Auftragsbestätigung oder den auf Weisung des Auftraggebers begonnenen Leistungsstart. Umfang, Ergebnisse, Termine, Einsatzort und Vergütung ergeben sich aus dem jeweiligen Angebot oder Mandatsvertrag. Änderungen des Leistungsumfangs bedürfen mindestens der Textform und können Termine sowie Vergütung anpassen.",
            ],
            [
              "03 / Leistung & Ergebnis",
              "SYNAPTRON erbringt die vereinbarten Leistungen sorgfältig, fachgerecht und nach anerkannten professionellen Standards. Soweit nicht ausdrücklich als verbindlich vereinbart, wird kein bestimmter wirtschaftlicher oder technischer Erfolg, keine Zertifizierung, behördliche Freigabe oder Kundenentscheidung geschuldet. Empfehlungen und Entscheidungen beruhen auf den zum jeweiligen Zeitpunkt verfügbaren Informationen.",
            ],
            [
              "04 / Mitwirkung des Auftraggebers",
              "Der Auftraggeber stellt rechtzeitig vollständige und richtige Informationen, Zugänge, Arbeitsmittel, Ansprechpartner und Entscheidungen bereit und weist auf besondere Sicherheits-, Compliance- und Standortregeln hin. Verzögerungen oder Mehraufwand aufgrund fehlender oder verspäteter Mitwirkung verlängern vereinbarte Fristen angemessen und können zusätzlich verrechnet werden.",
            ],
            [
              "05 / Personal & Dritte",
              "SYNAPTRON bestimmt die zur Leistungserbringung eingesetzten Personen und darf qualifizierte Mitarbeitende oder Unterauftragnehmer einsetzen. Ein Wechsel ist zulässig, sofern Qualifikation und Kontinuität des Mandats angemessen gewahrt bleiben. SYNAPTRON bleibt für die vertragsgemäße Leistung verantwortlich.",
            ],
            [
              "06 / Vergütung & Zahlung",
              "Vergütung und Abrechnungsmodell ergeben sich aus der Einzelvereinbarung; gesetzliche Mehrwertsteuer kommt hinzu, soweit geschuldet. Vorab vereinbarte Reise-, Übernachtungs- und Drittkosten werden zusätzlich berechnet. Rechnungen sind innerhalb von 30 Tagen ohne Abzug fällig. Bei Zahlungsverzug gelten der gesetzliche Verzugszins und die gesetzlichen Rechte.",
            ],
            [
              "07 / Termine & höhere Gewalt",
              "Termine sind nur verbindlich, wenn sie ausdrücklich als verbindlich bezeichnet werden. Bei höherer Gewalt oder anderen außerhalb des zumutbaren Einflussbereichs liegenden Ereignissen ruhen die betroffenen Pflichten für deren Dauer; Termine verschieben sich angemessen. Die Parteien informieren sich unverzüglich und begrenzen die Auswirkungen soweit zumutbar.",
            ],
            [
              "08 / Vertraulichkeit",
              "Beide Parteien behandeln nicht öffentliche kaufmännische, technische und organisatorische Informationen vertraulich und verwenden sie ausschließlich zur Durchführung des Mandats. Ausgenommen sind nachweislich bereits bekannte, rechtmäßig von Dritten erhaltene, ohne Pflichtverletzung öffentliche oder gesetzlich offenzulegende Informationen. Die Pflicht gilt nach Vertragsende fort; Geschäftsgeheimnisse bleiben geschützt, solange ihr Geheimnischarakter besteht.",
            ],
            [
              "09 / Arbeitsergebnisse & Rechte",
              "Vorbestehende Methoden, Modelle, Vorlagen, Software, Werkzeuge und Know-how verbleiben bei der jeweiligen Partei. Nach vollständiger Zahlung erhält der Auftraggeber an den speziell für ihn erstellten Arbeitsergebnissen ein einfaches, zeitlich und räumlich unbeschränktes Nutzungsrecht für eigene interne Geschäftszwecke. Eine Veröffentlichung, Veräußerung oder Weiterlizenzierung an Dritte bedarf der vorherigen Zustimmung von SYNAPTRON.",
            ],
            [
              "10 / Datenschutz",
              "Die Parteien bearbeiten Personendaten nach dem anwendbaren Datenschutzrecht, insbesondere dem Schweizer DSG. Der Auftraggeber bleibt für die Rechtmäßigkeit der bereitgestellten Daten und Weisungen verantwortlich. Soweit SYNAPTRON Personendaten im Auftrag bearbeitet, schließen die Parteien vor Beginn eine erforderliche Vereinbarung zur Auftragsbearbeitung. Ergänzend gilt die Datenschutzerklärung auf dieser Website.",
            ],
            [
              "11 / Haftung",
              "SYNAPTRON haftet unbeschränkt für vorsätzlich oder grobfahrlässig verursachte Schäden sowie in Fällen zwingender gesetzlicher Haftung. Soweit gesetzlich zulässig, ist die Haftung für leichte Fahrlässigkeit, Hilfspersonen, mittelbare Schäden, Folgeschäden, entgangenen Gewinn, Produktionsausfall und Datenverlust ausgeschlossen. Der Auftraggeber bleibt für unternehmerische Entscheidungen, Freigaben und die Umsetzung von Empfehlungen verantwortlich.",
            ],
            [
              "12 / Dauer & Beendigung",
              "Dauer und Kündigungsfristen ergeben sich aus der Einzelvereinbarung. Zwingende Beendigungsrechte, insbesondere nach Art. 404 OR, bleiben vorbehalten. Bis zur Beendigung erbrachte Leistungen, entstandene Kosten und verbindlich eingegangene Verpflichtungen sind zu vergüten. Eine Beendigung zur Unzeit kann die gesetzlich vorgesehenen Schadenersatzfolgen auslösen.",
            ],
            [
              "13 / Schlussbestimmungen",
              "Es gilt materielles Schweizer Recht unter Ausschluss des Kollisionsrechts und des UN-Kaufrechts. Ausschließlicher Gerichtsstand ist, soweit gesetzlich zulässig, der Sitz der SYNAPTRON GmbH in Einsiedeln, Kanton Schwyz. Sollte eine Bestimmung unwirksam sein, bleibt der übrige Vertrag wirksam. Bei Widersprüchen zwischen Übersetzungen ist die deutsche Fassung maßgebend.",
            ],
          ],
        },
        index: "W\xE4hlen Sie ein Kapitel.",
        menu: "Index",
        copyright: "\xA9 2026 Synaptron GmbH",
      },
      en: {
        chapters: ["Clarity", "Services", "Approach", "Contact", "Legal"],
        nav: ["Services", "Approach", "Contact", "Legal"],
        hero: {
          eyebrow: "Operational consulting for regulated industry",
          title: "Complexity needs",
          accent: "clarity.",
          sub: "Strategy \xB7 Engineering \xB7 Quality \xB7 Execution",
          cta: "Discover Synaptron",
        },
        services: {
          eyebrow: "01 / Service areas",
          title: `Where we take
responsibility.`,
          intro:
            "Four clearly defined service areas \u2013 from a critical starting point to a reliable operational result.",
          open: "Open service profile",
          note: "Synaptron combines technical depth with operational responsibility. We do more than advise \u2013 we lead implementation through to proven impact.",
          dialog: [
            "Service profile",
            "Typical situation",
            "Our mandate",
            "Specific services",
            "Client result",
            "Selected expertise",
            "Discuss a mandate",
            "Close service profile",
          ],
          items: [
            {
              title: "Quality & Compliance",
              teaser: "Stabilize management systems. Control regulatory risk.",
              situation:
                "Deviations recur, customers escalate or an audit is approaching. Documentation and operational reality do not form a reliable whole.",
              mandate:
                "We connect the management system, process reality, evidence and accountability. We close critical gaps and lead the organization through to demonstrable effectiveness.",
              services: [
                "Build, stabilize and develop QMS and IMS",
                "Lead audits, CAPA, 8D and effectiveness verification",
                "Establish certification readiness for ISO, IATF, MDR, FDA and explosion protection",
              ],
              result:
                "Audit-ready evidence, controlled changes, closed deviations and sustainably reduced quality costs.",
              expertise:
                "ISO 9001 / 13485 \xB7 IATF 16949 \xB7 MDR / FDA \xB7 ATEX / IECEx \xB7 ISO/IEC 80079-34 \xB7 international factory and supplier audits",
            },
            {
              title: "Product & Industrialization",
              teaser:
                "Bring products and processes safely into series production.",
              situation:
                "Launches remain unstable, defects return or approvals rely on assumptions. Product knowledge, process risk and manufacturing reality are not sufficiently connected.",
              mandate:
                "We lead product and process risks from concept to stable series production \u2013 with clear release criteria, reliable evidence and a controlled ramp-up.",
              services: [
                "Lead industrialization and launch programs operationally",
                "Systematically secure product and process risks",
                "Establish validation, process capability and series release",
              ],
              result:
                "Robust processes, stable launches, less rework and retesting, and reliable product and process approvals.",
              expertise:
                "APQP \xB7 PPAP \xB7 D-/P-FMEA \xB7 Control Plan \xB7 MSA \xB7 SPC \xB7 Validation \xB7 Safe Launch \xB7 mechatronics, machinery and medical devices",
            },
            {
              title: "Operational Excellence",
              teaser: "Make losses visible. Stabilize processes sustainably.",
              situation:
                "More data, inspections and meetings do not create clarity. Rework, local optimization and inconsistent standards conceal actual process performance.",
              mandate:
                "We establish a reliable reference state, expose deviations and embed a management routine that removes causes instead of managing symptoms.",
              services: [
                "Stabilize core processes and operating standards",
                "Make performance and quality losses transparent to root cause",
                "Embed effective daily management and continuous improvement",
              ],
              result:
                "Higher first-pass quality, lower cost of poor quality, stable operations and an organization that detects and solves deviations independently.",
              expertise:
                "Standard Work \xB7 Lean / CI \xB7 Value Stream \xB7 First-Pass Integrity \xB7 Root-Cause Verification \xB7 LPA \xB7 visual escalation \xB7 digital transparency",
            },
            {
              title: "Transformation & Interim",
              teaser:
                "Take responsibility. Stabilize performance. Embed change.",
              situation:
                "Performance and cost come under pressure, actions lose impact or the organization can no longer lead change reliably alongside daily operations.",
              mandate:
                "We assume operational leadership and delivery responsibility, establish priorities and control, and transfer the capabilities built back into the organization.",
              services: [
                "Assume interim leadership in critical operating phases",
                "Lead turnarounds, restructuring and transformation",
                "Direct programs, decisions and delivery with accountability",
              ],
              result:
                "Stabilized performance, controlled cost, faster decisions and sustainable change without permanent consultant dependency.",
              expertise:
                "30/60/90-day stabilization \xB7 PMO and governance \xB7 site ramp-up / wind-down \xB7 cost and value logic \xB7 international leadership \xB7 DE / EN / PL",
            },
          ],
        },
        approach: {
          eyebrow: "03 / Approach",
          title: `We create impact.
And leave capability.`,
          intro:
            "No parallel universe of reports and action lists \u2013 real change in real operations.",
          cta: "Discuss the starting point",
          items: [
            [
              "Clarify",
              "We enter the process, separate observation from assumption and establish a shared, reliable reference state.",
              "The actual problem is understood and clearly bounded.",
            ],
            [
              "Stabilize",
              "We protect the customer and operation, assign responsibility and establish a reliable decision and delivery cadence.",
              "Operations become predictable and controllable again.",
            ],
            [
              "Improve",
              "We remove causes, change process and organization, and verify impact through real results.",
              "Improvement is measurable \u2013 not merely approved.",
            ],
            [
              "Embed",
              "We transfer solutions into standards, leadership routines and capabilities, then return full responsibility.",
              "The organization can sustain the achieved state independently.",
            ],
          ],
        },
        contact: {
          eyebrow: "04 / Contact",
          overline: "A concrete challenge?",
          title: `Let us discuss
the starting point.`,
          cta: "Contact us",
          direct: "Direct contact",
          place: "Einsiedeln \xB7 Switzerland",
        },
        legal: {
          eyebrow: "Legal",
          title: `Company &
legal.`,
          tabs: ["Imprint", "Privacy", "Terms"],
          labels: ["Legal entity", "Represented by", "Registration", "Contact"],
          representative: `Jaroslaw Lukas Pluschke
Shareholder and Managing Director
with sole signatory authority`,
          registration: `Commercial Register Canton Schwyz
CH-130.4.035.924-0
UID: CHE-174.837.043`,
          privacy: [
            [
              "01 / Controller",
              "SYNAPTRON GmbH, Etzelstrasse 51b, 8840 Einsiedeln, Switzerland. Enquiries to Jaroslaw.Pluschke@synaptron.ch.",
            ],
            [
              "02 / Website access",
              "The IP address, time, requested resource, referrer, browser and operating system may be processed technically to provide and secure the website and diagnose faults.",
            ],
            [
              "03 / Contact",
              "Information you provide is processed to respond and manage the resulting communication or business relationship.",
            ],
            [
              "04 / Cookies & analytics",
              "No analytics or advertising trackers and no non-essential cookies are used. No profiling or automated individual decisions take place.",
            ],
            [
              "05 / Service providers",
              "Hosting and email providers may process data on our behalf. Required safeguards apply when data is processed abroad.",
            ],
            [
              "06 / Rights",
              "Personal data is retained only for its stated purpose or as required by law. Statutory access, correction, deletion and objection rights apply.",
            ],
            [
              "07 / Security",
              "We use appropriate technical and organizational measures. Last updated: 1 August 2026.",
            ],
          ],
          termsIntro:
            "General Terms and Conditions of SYNAPTRON GmbH for consulting, project, interim management, audit and expert sparring mandates with businesses and public-law organizations.",
          termsVersion:
            "Effective 5 August 2026 · The German version is legally authoritative.",
          terms: [
            [
              "01 / Scope & precedence",
              "These Terms apply exclusively to businesses and public-law organizations. They form part of the contract where the offer, order or mandate agreement refers to them and access is provided before the contract is concluded. Individual agreements take precedence. Different customer terms apply only if expressly accepted in writing by SYNAPTRON.",
            ],
            [
              "02 / Contract & scope",
              "A contract is concluded by signature, written order confirmation or commencement of services at the customer’s instruction. Scope, deliverables, dates, place of performance and fees are defined in the relevant offer or mandate agreement. Changes to scope require at least text form and may result in adjusted dates and fees.",
            ],
            [
              "03 / Performance & result",
              "SYNAPTRON performs the agreed services with due care, professional skill and in accordance with recognized professional standards. Unless expressly agreed as binding, no specific commercial or technical result, certification, regulatory approval or customer decision is guaranteed. Recommendations and decisions are based on the information available at the relevant time.",
            ],
            [
              "04 / Customer cooperation",
              "The customer provides complete and accurate information, access, resources, contacts and decisions in good time and identifies applicable safety, compliance and site rules. Delays or additional work caused by missing or late cooperation extend agreed deadlines appropriately and may be charged additionally.",
            ],
            [
              "05 / Personnel & third parties",
              "SYNAPTRON selects the persons used to perform the services and may engage qualified employees or subcontractors. Personnel may be replaced provided appropriate qualification and continuity of the mandate are maintained. SYNAPTRON remains responsible for contractual performance.",
            ],
            [
              "06 / Fees & payment",
              "Fees and the billing model are set out in the individual agreement; statutory VAT is added where due. Pre-approved travel, accommodation and third-party costs are charged separately. Invoices are due within 30 days without deduction. Statutory default interest and remedies apply in the event of late payment.",
            ],
            [
              "07 / Dates & force majeure",
              "Dates are binding only where expressly designated as binding. In the event of force majeure or circumstances outside a party’s reasonable control, affected obligations are suspended for the duration and deadlines are extended appropriately. The parties inform each other without delay and mitigate the effects where reasonably possible.",
            ],
            [
              "08 / Confidentiality",
              "Each party keeps non-public commercial, technical and organizational information confidential and uses it solely to perform the mandate. This does not apply to information demonstrably already known, lawfully received from a third party, made public without breach, or required to be disclosed by law. The obligation survives termination; trade secrets remain protected while their confidential character continues.",
            ],
            [
              "09 / Deliverables & rights",
              "Pre-existing methods, models, templates, software, tools and know-how remain with the respective party. Following full payment, the customer receives a non-exclusive, perpetual and worldwide right to use deliverables created specifically for it for its own internal business purposes. Publication, sale or sublicensing to third parties requires SYNAPTRON’s prior consent.",
            ],
            [
              "10 / Data protection",
              "The parties process personal data in accordance with applicable data protection law, particularly the Swiss FADP. The customer remains responsible for the lawfulness of data and instructions it provides. Where SYNAPTRON processes personal data on behalf of the customer, the parties conclude any required data processing agreement before processing begins. The website Privacy Notice also applies.",
            ],
            [
              "11 / Liability",
              "SYNAPTRON has unlimited liability for damage caused intentionally or through gross negligence and where liability is mandatory by law. To the extent permitted by law, liability for ordinary negligence, auxiliary persons, indirect or consequential loss, lost profit, production downtime and data loss is excluded. The customer remains responsible for business decisions, approvals and implementation of recommendations.",
            ],
            [
              "12 / Term & termination",
              "The term and notice periods are defined in the individual agreement. Mandatory termination rights, including Article 404 of the Swiss Code of Obligations, remain reserved. Services performed, costs incurred and binding commitments entered into up to termination must be paid. Termination at an inopportune time may give rise to statutory damages.",
            ],
            [
              "13 / Final provisions",
              "Substantive Swiss law applies, excluding conflict-of-law rules and the UN Convention on Contracts for the International Sale of Goods. To the extent permitted by law, the exclusive place of jurisdiction is the registered office of SYNAPTRON GmbH in Einsiedeln, Canton Schwyz. If a provision is invalid, the remainder of the contract remains effective. In case of discrepancies between translations, the German version prevails.",
            ],
          ],
        },
        index: "Select a chapter.",
        menu: "Index",
        copyright: "\xA9 2026 Synaptron GmbH",
      },
      pl: {
        chapters: [
          "Przejrzysto\u015B\u0107",
          "Us\u0142ugi",
          "Spos\xF3b dzia\u0142ania",
          "Kontakt",
          "Informacje prawne",
        ],
        nav: [
          "Us\u0142ugi",
          "Spos\xF3b dzia\u0142ania",
          "Kontakt",
          "Informacje prawne",
        ],
        hero: {
          eyebrow: "Doradztwo operacyjne dla bran\u017C regulowanych",
          title: "Z\u0142o\u017Cono\u015B\u0107 wymaga",
          accent: "przejrzysto\u015Bci.",
          sub: "Strategia \xB7 Technika \xB7 Jako\u015B\u0107 \xB7 Realizacja",
          cta: "Poznaj Synaptron",
        },
        services: {
          eyebrow: "01 / Obszary us\u0142ug",
          title: `Gdzie przejmujemy
odpowiedzialno\u015B\u0107.`,
          intro:
            "Cztery jasno okre\u015Blone obszary \u2013 od krytycznej sytuacji wyj\u015Bciowej do trwa\u0142ego wyniku operacyjnego.",
          open: "Otw\xF3rz profil us\u0142ugi",
          note: "Synaptron \u0142\u0105czy wiedz\u0119 techniczn\u0105 z odpowiedzialno\u015Bci\u0105 operacyjn\u0105. Nie tylko doradzamy \u2013 prowadzimy realizacj\u0119 a\u017C do potwierdzonego efektu.",
          dialog: [
            "Profil us\u0142ugi",
            "Typowa sytuacja",
            "Nasze zadanie",
            "Konkretne us\u0142ugi",
            "Wynik dla klienta",
            "Wybrane kompetencje",
            "Om\xF3w zlecenie",
            "Zamknij profil us\u0142ugi",
          ],
          items: [
            {
              title: "Quality & Compliance",
              teaser:
                "Stabilizujemy systemy zarz\u0105dzania. Ograniczamy ryzyko regulacyjne.",
              situation:
                "Niezgodno\u015Bci powracaj\u0105, klienci eskaluj\u0105 lub zbli\u017Ca si\u0119 audyt. Dokumentacja i rzeczywisto\u015B\u0107 operacyjna nie tworz\u0105 wiarygodnej ca\u0142o\u015Bci.",
              mandate:
                "\u0141\u0105czymy system zarz\u0105dzania, realny proces, dowody i odpowiedzialno\u015B\u0107. Zamykamy krytyczne luki i prowadzimy organizacj\u0119 do wykazanej skuteczno\u015Bci.",
              services: [
                "Budowa, stabilizacja i rozw\xF3j QMS oraz IMS",
                "Prowadzenie audyt\xF3w, CAPA, 8D i weryfikacji skuteczno\u015Bci",
                "Przygotowanie do certyfikacji ISO, IATF, MDR, FDA i ochrony przeciwwybuchowej",
              ],
              result:
                "Dowody gotowe do audytu, kontrolowane zmiany, zamkni\u0119te niezgodno\u015Bci i trwale ni\u017Csze koszty jako\u015Bci.",
              expertise:
                "ISO 9001 / 13485 \xB7 IATF 16949 \xB7 MDR / FDA \xB7 ATEX / IECEx \xB7 ISO/IEC 80079-34 \xB7 mi\u0119dzynarodowe audyty fabryk i dostawc\xF3w",
            },
            {
              title: "Product & Industrialization",
              teaser:
                "Bezpiecznie wprowadzamy produkty i procesy do produkcji seryjnej.",
              situation:
                "Uruchomienia pozostaj\u0105 niestabilne, b\u0142\u0119dy wracaj\u0105 lub zwolnienia opieraj\u0105 si\u0119 na za\u0142o\u017Ceniach. Wiedza o produkcie, ryzyko procesu i realia produkcji nie s\u0105 sp\xF3jne.",
              mandate:
                "Prowadzimy ryzyka produktu i procesu od koncepcji do stabilnej serii \u2013 z jasnymi kryteriami zwolnienia, wiarygodnymi dowodami i kontrolowanym rozruchem.",
              services: [
                "Operacyjne prowadzenie industrializacji i uruchomie\u0144",
                "Systemowe zabezpieczenie ryzyk produktu i procesu",
                "Zapewnienie walidacji, zdolno\u015Bci procesu i zwolnienia seryjnego",
              ],
              result:
                "Odporne procesy, stabilne uruchomienia, mniej poprawek i ponownych test\xF3w oraz wiarygodne zwolnienia.",
              expertise:
                "APQP \xB7 PPAP \xB7 D-/P-FMEA \xB7 Control Plan \xB7 MSA \xB7 SPC \xB7 walidacja \xB7 Safe Launch \xB7 mechatronika, maszyny i wyroby medyczne",
            },
            {
              title: "Operational Excellence",
              teaser: "Uwidaczniamy straty. Trwale stabilizujemy procesy.",
              situation:
                "Wi\u0119cej danych, kontroli i spotka\u0144 nie daje przejrzysto\u015Bci. Poprawki, lokalna optymalizacja i niesp\xF3jne standardy ukrywaj\u0105 realn\u0105 wydajno\u015B\u0107 procesu.",
              mandate:
                "Tworzymy wiarygodny stan odniesienia, uwidaczniamy odchylenia i zakotwiczamy rutyn\u0119 zarz\u0105dzania, kt\xF3ra usuwa przyczyny zamiast zarz\u0105dza\u0107 objawami.",
              services: [
                "Stabilizacja proces\xF3w podstawowych i standard\xF3w operacyjnych",
                "Ujawnienie strat wydajno\u015Bci i jako\u015Bci a\u017C do przyczyny \u017Ar\xF3d\u0142owej",
                "Skuteczne zakotwiczenie codziennego zarz\u0105dzania i ci\u0105g\u0142ego doskonalenia",
              ],
              result:
                "Wy\u017Csza jako\u015B\u0107 za pierwszym razem, ni\u017Csze koszty z\u0142ej jako\u015Bci, stabilne procesy i organizacja samodzielnie rozwi\u0105zuj\u0105ca odchylenia.",
              expertise:
                "Standard Work \xB7 Lean / CI \xB7 Value Stream \xB7 First-Pass Integrity \xB7 Root-Cause Verification \xB7 LPA \xB7 eskalacja wizualna \xB7 przejrzysto\u015B\u0107 cyfrowa",
            },
            {
              title: "Transformation & Interim",
              teaser:
                "Przejmujemy odpowiedzialno\u015B\u0107. Stabilizujemy wyniki. Utrwalamy zmian\u0119.",
              situation:
                "Wyniki i koszty s\u0105 pod presj\u0105, dzia\u0142ania trac\u0105 skuteczno\u015B\u0107 lub organizacja nie potrafi prowadzi\u0107 zmiany r\xF3wnolegle z dzia\u0142alno\u015Bci\u0105 operacyjn\u0105.",
              mandate:
                "Przejmujemy odpowiedzialno\u015B\u0107 za zarz\u0105dzanie operacyjne i realizacj\u0119, ustalamy priorytety i sterowalno\u015B\u0107, a nast\u0119pnie przekazujemy zbudowane kompetencje organizacji.",
              services: [
                "Przej\u0119cie zarz\u0105dzania interim w krytycznych fazach",
                "Prowadzenie turnaroundu, restrukturyzacji i transformacji",
                "Odpowiedzialne prowadzenie program\xF3w, decyzji i realizacji",
              ],
              result:
                "Ustabilizowane wyniki, kontrolowane koszty, szybsze decyzje i trwa\u0142a zmiana bez sta\u0142ej zale\u017Cno\u015Bci od konsultant\xF3w.",
              expertise:
                "stabilizacja 30/60/90 dni \xB7 PMO i governance \xB7 uruchamianie / wygaszanie zak\u0142ad\xF3w \xB7 logika kosztu i warto\u015Bci \xB7 przyw\xF3dztwo mi\u0119dzynarodowe \xB7 DE / EN / PL",
            },
          ],
        },
        approach: {
          eyebrow: "03 / Spos\xF3b dzia\u0142ania",
          title: `Tworzymy efekt.
Pozostawiamy kompetencje.`,
          intro:
            "Bez r\xF3wnoleg\u0142ego \u015Bwiata raport\xF3w i list dzia\u0142a\u0144 \u2013 realna zmiana w realnej dzia\u0142alno\u015Bci.",
          cta: "Om\xF3w sytuacj\u0119 wyj\u015Bciow\u0105",
          items: [
            [
              "Wyja\u015Bniamy",
              "Wchodzimy w proces, oddzielamy obserwacj\u0119 od za\u0142o\u017Cenia i tworzymy wsp\xF3lny, wiarygodny stan odniesienia.",
              "Rzeczywisty problem jest zrozumiany i jasno okre\u015Blony.",
            ],
            [
              "Stabilizujemy",
              "Chronimy klienta i dzia\u0142alno\u015B\u0107, porz\u0105dkujemy odpowiedzialno\u015B\u0107 oraz ustanawiamy rytm decyzji i realizacji.",
              "Dzia\u0142alno\u015B\u0107 ponownie staje si\u0119 przewidywalna i sterowalna.",
            ],
            [
              "Doskonalimy",
              "Usuwamy przyczyny, zmieniamy proces i organizacj\u0119 oraz potwierdzamy efekt rzeczywistymi wynikami.",
              "Poprawa jest mierzalna \u2013 nie tylko zatwierdzona.",
            ],
            [
              "Utrwalamy",
              "Przenosimy rozwi\u0105zania do standard\xF3w, rutyn zarz\u0105dczych i kompetencji, po czym w pe\u0142ni oddajemy odpowiedzialno\u015B\u0107.",
              "Organizacja samodzielnie utrzymuje osi\u0105gni\u0119ty stan.",
            ],
          ],
        },
        contact: {
          eyebrow: "04 / Kontakt",
          overline: "Konkretne wyzwanie?",
          title: `Porozmawiajmy o
sytuacji wyj\u015Bciowej.`,
          cta: "Skontaktuj si\u0119",
          direct: "Kontakt bezpo\u015Bredni",
          place: "Einsiedeln \xB7 Szwajcaria",
        },
        legal: {
          eyebrow: "Informacje prawne",
          title: `Firma i
prawo.`,
          tabs: ["Impressum", "Ochrona danych", "OWU"],
          labels: [
            "Podmiot prawny",
            "Reprezentowany przez",
            "Rejestracja",
            "Kontakt",
          ],
          representative: `Jaroslaw Lukas Pluschke
Wsp\xF3lnik i dyrektor zarz\u0105dzaj\u0105cy
z prawem do samodzielnej reprezentacji`,
          registration: `Rejestr handlowy kantonu Schwyz
CH-130.4.035.924-0
UID: CHE-174.837.043`,
          privacy: [
            [
              "01 / Administrator",
              "SYNAPTRON GmbH, Etzelstrasse 51b, 8840 Einsiedeln, Szwajcaria. Pytania: Jaroslaw.Pluschke@synaptron.ch.",
            ],
            [
              "02 / Dost\u0119p do strony",
              "W celu udost\u0119pnienia i zabezpieczenia strony oraz diagnostyki b\u0142\u0119d\xF3w mog\u0105 by\u0107 przetwarzane: adres IP, czas, zas\xF3b, referrer, przegl\u0105darka i system operacyjny.",
            ],
            [
              "03 / Kontakt",
              "Przekazane dane s\u0105 przetwarzane w celu udzielenia odpowiedzi i obs\u0142ugi komunikacji lub relacji biznesowej.",
            ],
            [
              "04 / Cookies i analityka",
              "Nie stosujemy tracker\xF3w analitycznych ani reklamowych oraz zb\u0119dnych cookies. Nie prowadzimy profilowania ani automatycznych decyzji indywidualnych.",
            ],
            [
              "05 / Us\u0142ugodawcy",
              "Dostawcy hostingu i poczty mog\u0105 przetwarza\u0107 dane w naszym imieniu. Przy przetwarzaniu za granic\u0105 stosujemy wymagane zabezpieczenia.",
            ],
            [
              "06 / Prawa",
              "Dane osobowe przechowujemy wy\u0142\u0105cznie zgodnie z celem lub wymogami prawa. Obowi\u0105zuj\u0105 ustawowe prawa dost\u0119pu, korekty, usuni\u0119cia i sprzeciwu.",
            ],
            [
              "07 / Bezpiecze\u0144stwo",
              "Stosujemy odpowiednie \u015Brodki techniczne i organizacyjne. Stan na 1 sierpnia 2026 r.",
            ],
          ],
          termsIntro:
            "Ogólne Warunki Umów SYNAPTRON GmbH dotyczące mandatów doradczych, projektowych, interim management, audytowych i eksperckiego sparringu dla przedsiębiorstw oraz podmiotów prawa publicznego.",
          termsVersion:
            "Obowiązują od 5 sierpnia 2026 r. · Prawnie wiążąca jest wersja niemiecka.",
          terms: [
            [
              "01 / Zakres i pierwszeństwo",
              "Niniejsze OWU mają zastosowanie wyłącznie wobec przedsiębiorstw i podmiotów prawa publicznego. Stają się częścią umowy, jeżeli oferta, zlecenie lub umowa mandatowa odwołuje się do nich, a dostęp do nich zapewniono przed zawarciem umowy. Uzgodnienia indywidualne mają pierwszeństwo. Odmienne warunki klienta obowiązują wyłącznie po ich wyraźnym pisemnym zaakceptowaniu przez SYNAPTRON.",
            ],
            [
              "02 / Umowa i zakres świadczeń",
              "Umowa zostaje zawarta przez podpisanie, pisemne potwierdzenie zlecenia lub rozpoczęcie świadczenia usług na polecenie klienta. Zakres, rezultaty, terminy, miejsce realizacji i wynagrodzenie określa właściwa oferta lub umowa mandatowa. Zmiany zakresu wymagają co najmniej formy tekstowej i mogą skutkować zmianą terminów oraz wynagrodzenia.",
            ],
            [
              "03 / Wykonanie i rezultat",
              "SYNAPTRON wykonuje uzgodnione usługi z należytą starannością, profesjonalnie i zgodnie z uznanymi standardami zawodowymi. O ile nie uzgodniono wyraźnie inaczej, SYNAPTRON nie gwarantuje określonego rezultatu gospodarczego lub technicznego, certyfikacji, zgody organu ani decyzji klienta. Zalecenia i decyzje opierają się na informacjach dostępnych w danym czasie.",
            ],
            [
              "04 / Współdziałanie klienta",
              "Klient terminowo udostępnia kompletne i prawidłowe informacje, dostępy, zasoby, osoby kontaktowe i decyzje oraz wskazuje obowiązujące zasady bezpieczeństwa, compliance i zakładu. Opóźnienia lub dodatkowy nakład spowodowane brakiem albo opóźnieniem współdziałania odpowiednio wydłużają terminy i mogą zostać dodatkowo rozliczone.",
            ],
            [
              "05 / Personel i osoby trzecie",
              "SYNAPTRON wybiera osoby zaangażowane w realizację i może korzystać z wykwalifikowanych pracowników lub podwykonawców. Zmiana personelu jest dopuszczalna, jeżeli zachowane zostaną odpowiednie kwalifikacje i ciągłość mandatu. SYNAPTRON pozostaje odpowiedzialny za wykonanie zgodne z umową.",
            ],
            [
              "06 / Wynagrodzenie i płatność",
              "Wynagrodzenie i model rozliczeń określa umowa indywidualna; ustawowy VAT dolicza się, jeżeli jest należny. Wcześniej uzgodnione koszty podróży, noclegów i usług osób trzecich są rozliczane dodatkowo. Faktury są płatne w terminie 30 dni bez potrąceń. W razie opóźnienia obowiązują ustawowe odsetki i środki prawne.",
            ],
            [
              "07 / Terminy i siła wyższa",
              "Terminy są wiążące wyłącznie, gdy zostały wyraźnie oznaczone jako wiążące. W przypadku siły wyższej lub zdarzeń pozostających poza rozsądną kontrolą strony dotknięte obowiązki ulegają zawieszeniu, a terminy odpowiedniemu przedłużeniu. Strony niezwłocznie się informują i w rozsądnym zakresie ograniczają skutki.",
            ],
            [
              "08 / Poufność",
              "Strony zachowują w poufności niepubliczne informacje handlowe, techniczne i organizacyjne oraz wykorzystują je wyłącznie do realizacji mandatu. Wyjątek stanowią informacje wcześniej znane, legalnie otrzymane od osoby trzeciej, ujawnione publicznie bez naruszenia obowiązków lub podlegające ujawnieniu z mocy prawa. Obowiązek trwa po zakończeniu umowy; tajemnice przedsiębiorstwa są chronione tak długo, jak zachowują poufny charakter.",
            ],
            [
              "09 / Rezultaty prac i prawa",
              "Istniejące wcześniej metody, modele, szablony, oprogramowanie, narzędzia i know-how pozostają własnością odpowiedniej strony. Po pełnej zapłacie klient otrzymuje niewyłączne, nieograniczone czasowo i terytorialnie prawo do wewnętrznego wykorzystania rezultatów przygotowanych specjalnie dla niego. Publikacja, sprzedaż lub udzielanie dalszych licencji osobom trzecim wymaga uprzedniej zgody SYNAPTRON.",
            ],
            [
              "10 / Ochrona danych",
              "Strony przetwarzają dane osobowe zgodnie z właściwym prawem, w szczególności szwajcarską ustawą o ochronie danych (DSG). Klient odpowiada za zgodność z prawem przekazanych danych i instrukcji. Jeżeli SYNAPTRON przetwarza dane na zlecenie, strony przed rozpoczęciem zawierają wymaganą umowę powierzenia przetwarzania. Uzupełniająco obowiązuje polityka prywatności na tej stronie.",
            ],
            [
              "11 / Odpowiedzialność",
              "SYNAPTRON ponosi nieograniczoną odpowiedzialność za szkody wyrządzone umyślnie lub wskutek rażącego niedbalstwa oraz w przypadkach bezwzględnie obowiązującej odpowiedzialności ustawowej. W zakresie dozwolonym prawem wyłącza się odpowiedzialność za lekkie niedbalstwo, osoby pomocnicze, szkody pośrednie i następcze, utracony zysk, przestoje produkcji i utratę danych. Klient odpowiada za decyzje biznesowe, zatwierdzenia i wdrożenie zaleceń.",
            ],
            [
              "12 / Okres i rozwiązanie",
              "Okres obowiązywania i terminy wypowiedzenia określa umowa indywidualna. Bezwzględnie obowiązujące prawa do zakończenia, w szczególności art. 404 szwajcarskiego Kodeksu zobowiązań (OR), pozostają nienaruszone. Usługi wykonane, koszty poniesione i wiążące zobowiązania podjęte do chwili zakończenia podlegają zapłacie. Rozwiązanie w niewłaściwym czasie może skutkować ustawowym obowiązkiem odszkodowawczym.",
            ],
            [
              "13 / Postanowienia końcowe",
              "Obowiązuje materialne prawo szwajcarskie z wyłączeniem norm kolizyjnych oraz Konwencji Narodów Zjednoczonych o umowach międzynarodowej sprzedaży towarów. O ile prawo na to zezwala, wyłączną właściwość mają sądy siedziby SYNAPTRON GmbH w Einsiedeln, kanton Schwyz. Nieważność jednego postanowienia nie narusza pozostałej części umowy. W razie rozbieżności między tłumaczeniami pierwszeństwo ma wersja niemiecka.",
            ],
          ],
        },
        index: "Wybierz rozdzia\u0142.",
        menu: "Indeks",
        copyright: "\xA9 2026 Synaptron GmbH",
      },
      sq: {
        chapters: [
          "Qart\xEBsi",
          "Sh\xEBrbimet",
          "M\xEBnyra e pun\xEBs",
          "Kontakt",
          "Ligjore",
        ],
        nav: ["Sh\xEBrbimet", "M\xEBnyra e pun\xEBs", "Kontakt", "Ligjore"],
        hero: {
          eyebrow: "Konsulenc\xEB operative p\xEBr industri t\xEB rregulluara",
          title: "Kompleksiteti k\xEBrkon",
          accent: "qart\xEBsi.",
          sub: "Strategji \xB7 Inxhinieri \xB7 Cil\xEBsi \xB7 Zbatim",
          cta: "Zbuloni Synaptron",
        },
        services: {
          eyebrow: "01 / Fushat e sh\xEBrbimit",
          title: `Ku marrim
p\xEBrgjegj\xEBsi.`,
          intro:
            "Kat\xEBr fusha t\xEB p\xEBrcaktuara qart\xEB \u2013 nga gjendja kritike fillestare deri te rezultati i q\xEBndruesh\xEBm operativ.",
          open: "Hap profilin e sh\xEBrbimit",
          note: "Synaptron bashkon thell\xEBsin\xEB teknike me p\xEBrgjegj\xEBsin\xEB operative. Ne nuk japim vet\xEBm k\xEBshilla \u2013 e udh\xEBheqim zbatimin deri te ndikimi i d\xEBshmuar.",
          dialog: [
            "Profili i sh\xEBrbimit",
            "Situata tipike",
            "Mandati yn\xEB",
            "Sh\xEBrbimet konkrete",
            "Rezultati p\xEBr klientin",
            "Ekspertiza e p\xEBrzgjedhur",
            "Diskutoni mandatin",
            "Mbyll profilin",
          ],
          items: [
            {
              title: "Quality & Compliance",
              teaser:
                "Stabilizojm\xEB sistemet e menaxhimit. Kontrollojm\xEB rrezikun rregullator.",
              situation:
                "Devijimet p\xEBrs\xEBriten, klient\xEBt eskalojn\xEB ose po afrohet nj\xEB auditim. Dokumentacioni dhe realiteti operativ nuk krijojn\xEB nj\xEB t\xEBr\xEBsi t\xEB besueshme.",
              mandate:
                "Ne lidhim sistemin e menaxhimit, realitetin e procesit, d\xEBshmit\xEB dhe p\xEBrgjegj\xEBsin\xEB. Mbyllim boshll\xEBqet kritike dhe e udh\xEBheqim organizat\xEBn deri te efektiviteti i d\xEBshmuar.",
              services: [
                "Nd\xEBrtimi, stabilizimi dhe zhvillimi i QMS dhe IMS",
                "Udh\xEBheqja e auditimeve, CAPA, 8D dhe verifikimit t\xEB efektivitetit",
                "Arritja e gatishm\xEBris\xEB p\xEBr certifikim ISO, IATF, MDR, FDA dhe mbrojtje nga shp\xEBrthimi",
              ],
              result:
                "D\xEBshmi t\xEB gatshme p\xEBr auditim, ndryshime t\xEB kontrolluara, devijime t\xEB mbyllura dhe kosto cil\xEBsie t\xEB ulura n\xEB m\xEBnyr\xEB t\xEB q\xEBndrueshme.",
              expertise:
                "ISO 9001 / 13485 \xB7 IATF 16949 \xB7 MDR / FDA \xB7 ATEX / IECEx \xB7 ISO/IEC 80079-34 \xB7 auditime nd\xEBrkomb\xEBtare t\xEB fabrikave dhe furnitor\xEBve",
            },
            {
              title: "Product & Industrialization",
              teaser:
                "I sjellim produktet dhe proceset n\xEB seri n\xEB m\xEBnyr\xEB t\xEB sigurt.",
              situation:
                "Nisjet mbeten t\xEB paq\xEBndrueshme, gabimet rikthehen ose aprovimet mb\xEBshteten n\xEB supozime. Njohuria e produktit, rreziku i procesit dhe realiteti i prodhimit nuk jan\xEB t\xEB lidhura mjaftuesh\xEBm.",
              mandate:
                "Udh\xEBheqim rreziqet e produktit dhe procesit nga koncepti deri te seria e q\xEBndrueshme \u2013 me kritere t\xEB qarta aprovimi, d\xEBshmi t\xEB besueshme dhe rritje t\xEB kontrolluar t\xEB prodhimit.",
              services: [
                "Udh\xEBheqja operative e industrializimit dhe nisjes",
                "Sigurimi sistematik i rreziqeve t\xEB produktit dhe procesit",
                "Arritja e validimit, aft\xEBsis\xEB s\xEB procesit dhe aprovimit p\xEBr seri",
              ],
              result:
                "Procese robuste, nisje t\xEB q\xEBndrueshme, m\xEB pak ripunim dhe ritestim, si dhe aprovime t\xEB besueshme t\xEB produktit dhe procesit.",
              expertise:
                "APQP \xB7 PPAP \xB7 D-/P-FMEA \xB7 Control Plan \xB7 MSA \xB7 SPC \xB7 validim \xB7 Safe Launch \xB7 mekatronik\xEB, makineri dhe pajisje mjek\xEBsore",
            },
            {
              title: "Operational Excellence",
              teaser:
                "I b\xEBjm\xEB humbjet t\xEB dukshme. Stabilizojm\xEB proceset n\xEB m\xEBnyr\xEB t\xEB q\xEBndrueshme.",
              situation:
                "M\xEB shum\xEB t\xEB dh\xEBna, kontrolle dhe takime nuk sjellin qart\xEBsi. Ripunimi, optimizimi lokal dhe standardet jo t\xEB nj\xEBtrajtshme fshehin performanc\xEBn reale t\xEB procesit.",
              mandate:
                "Krijojm\xEB nj\xEB gjendje t\xEB besueshme reference, b\xEBjm\xEB devijimet t\xEB dukshme dhe vendosim nj\xEB rutin\xEB menaxhimi q\xEB eliminon shkaqet n\xEB vend se t\xEB administroj\xEB simptomat.",
              services: [
                "Stabilizimi i proceseve kryesore dhe standardeve operative",
                "B\xEBrja transparente e humbjeve t\xEB performanc\xEBs dhe cil\xEBsis\xEB deri te shkaku rr\xEBnj\xEBsor",
                "Vendosja efektive e menaxhimit ditor dhe p\xEBrmir\xEBsimit t\xEB vazhduesh\xEBm",
              ],
              result:
                "Cil\xEBsi m\xEB e lart\xEB n\xEB kalimin e par\xEB, kosto m\xEB t\xEB ul\xEBta t\xEB cil\xEBsis\xEB, procese stabile dhe nj\xEB organizat\xEB q\xEB i dallon dhe i zgjidh vet\xEB devijimet.",
              expertise:
                "Standard Work \xB7 Lean / CI \xB7 Value Stream \xB7 First-Pass Integrity \xB7 Root-Cause Verification \xB7 LPA \xB7 eskalim vizual \xB7 transparenc\xEB digjitale",
            },
            {
              title: "Transformation & Interim",
              teaser:
                "Marrim p\xEBrgjegj\xEBsi. Stabilizojm\xEB performanc\xEBn. Rr\xEBnjosim ndryshimin.",
              situation:
                "Performanca dhe kostot jan\xEB n\xEBn presion, masat humbin efektin ose organizata nuk mund ta udh\xEBheq\xEB m\xEB ndryshimin krahas pun\xEBs s\xEB p\xEBrditshme.",
              mandate:
                "Marrim p\xEBrgjegj\xEBsin\xEB p\xEBr udh\xEBheqjen operative dhe zbatimin, vendosim prioritete dhe kontroll, pastaj ia transferojm\xEB organizat\xEBs aft\xEBsit\xEB e nd\xEBrtuara.",
              services: [
                "Marrja e udh\xEBheqjes s\xEB p\xEBrkohshme n\xEB faza kritike operative",
                "Udh\xEBheqja e kthes\xEBs, ristrukturimit dhe transformimit",
                "Drejtimi me p\xEBrgjegj\xEBsi i programeve, vendimeve dhe zbatimit",
              ],
              result:
                "Performanc\xEB e stabilizuar, kosto t\xEB kontrolluara, vendime m\xEB t\xEB shpejta dhe ndryshim i q\xEBndruesh\xEBm pa var\xEBsi t\xEB p\xEBrhershme nga konsulent\xEBt.",
              expertise:
                "stabilizim 30/60/90-ditor \xB7 PMO dhe qeverisje \xB7 ngritje / mbyllje lokacionesh \xB7 logjik\xEB e kostos dhe vler\xEBs \xB7 udh\xEBheqje nd\xEBrkomb\xEBtare \xB7 DE / EN / PL",
            },
          ],
        },
        approach: {
          eyebrow: "03 / M\xEBnyra e pun\xEBs",
          title: `Krijojm\xEB ndikim.
Dhe l\xEBm\xEB aft\xEBsi.`,
          intro:
            "Jo nj\xEB bot\xEB paralele raportesh dhe listash masash \u2013 por ndryshim real n\xEB operacionet reale.",
          cta: "Diskutoni gjendjen fillestare",
          items: [
            [
              "Qart\xEBsojm\xEB",
              "Hyjm\xEB n\xEB proces, ndajm\xEB v\xEBzhgimin nga supozimi dhe krijojm\xEB nj\xEB gjendje t\xEB p\xEBrbashk\xEBt e t\xEB besueshme reference.",
              "Problemi real kuptohet dhe p\xEBrcaktohet qart\xEB.",
            ],
            [
              "Stabilizojm\xEB",
              "Mbrojm\xEB klientin dhe operacionin, caktojm\xEB p\xEBrgjegj\xEBsit\xEB dhe vendosim nj\xEB rit\xEBm t\xEB besuesh\xEBm vendimmarrjeje dhe zbatimi.",
              "Operacioni b\xEBhet p\xEBrs\xEBri i parashikuesh\xEBm dhe i kontrolluesh\xEBm.",
            ],
            [
              "P\xEBrmir\xEBsojm\xEB",
              "Eliminojm\xEB shkaqet, ndryshojm\xEB procesin dhe organizat\xEBn dhe konfirmojm\xEB ndikimin p\xEBrmes rezultateve reale.",
              "P\xEBrmir\xEBsimi \xEBsht\xEB i matsh\xEBm \u2013 jo vet\xEBm i miratuar.",
            ],
            [
              "Rr\xEBnjosim",
              "I kthejm\xEB zgjidhjet n\xEB standarde, rutina udh\xEBheqjeje dhe aft\xEBsi, pastaj e rikthejm\xEB plot\xEBsisht p\xEBrgjegj\xEBsin\xEB.",
              "Organizata mund ta ruaj\xEB vet\xEB gjendjen e arritur.",
            ],
          ],
        },
        contact: {
          eyebrow: "04 / Kontakt",
          overline: "Nj\xEB sfid\xEB konkrete?",
          title: `Le t\xEB flasim p\xEBr
gjendjen fillestare.`,
          cta: "Na kontaktoni",
          direct: "Kontakt i drejtp\xEBrdrejt\xEB",
          place: "Einsiedeln \xB7 Zvic\xEBr",
        },
        legal: {
          eyebrow: "Ligjore",
          title: `Kompania dhe
e drejta.`,
          tabs: ["Impresumi", "Mbrojtja e të dhënave", "Kushtet"],
          labels: [
            "Subjekti juridik",
            "P\xEBrfaq\xEBsuar nga",
            "Regjistrimi",
            "Kontakt",
          ],
          representative: `Jaroslaw Lukas Pluschke
Ortak dhe drejtor menaxhues
me t\xEB drejt\xEB n\xEBnshkrimi individual`,
          registration: `Regjistri tregtar i Kantonit Schwyz
CH-130.4.035.924-0
UID: CHE-174.837.043`,
          privacy: [
            [
              "01 / P\xEBrgjegj\xEBsi",
              "SYNAPTRON GmbH, Etzelstrasse 51b, 8840 Einsiedeln, Zvic\xEBr. Pyetjet d\xEBrgohen n\xEB Jaroslaw.Pluschke@synaptron.ch.",
            ],
            [
              "02 / Qasja n\xEB faqe",
              "P\xEBr ofrimin dhe sigurin\xEB e faqes dhe diagnostikimin e gabimeve mund t\xEB p\xEBrpunohen adresa IP, koha, burimi, referuesi, shfletuesi dhe sistemi operativ.",
            ],
            [
              "03 / Kontakti",
              "T\xEB dh\xEBnat e d\xEBrguara p\xEBrpunohen p\xEBr t\u2019ju p\xEBrgjigjur dhe p\xEBr t\xEB menaxhuar komunikimin ose marr\xEBdh\xEBnien afariste.",
            ],
            [
              "04 / Cookies dhe analiza",
              "Nuk p\xEBrdorim gjurmues analitik\xEB apo reklamues dhe as cookies jo t\xEB domosdoshme. Nuk b\xEBjm\xEB profilizim apo vendimmarrje individuale t\xEB automatizuar.",
            ],
            [
              "05 / Ofruesit e sh\xEBrbimeve",
              "Ofruesit e hostimit dhe emailit mund t\xEB p\xEBrpunojn\xEB t\xEB dh\xEBna p\xEBr llogarin\xEB ton\xEB. P\xEBr p\xEBrpunimin jasht\xEB vendit zbatohen masat e k\xEBrkuara mbrojt\xEBse.",
            ],
            [
              "06 / T\xEB drejtat",
              "T\xEB dh\xEBnat personale ruhen vet\xEBm p\xEBr q\xEBllimin e deklaruar ose sipas k\xEBrkesave ligjore. Zbatohen t\xEB drejtat ligjore p\xEBr qasje, korrigjim, fshirje dhe kund\xEBrshtim.",
            ],
            [
              "07 / Siguria",
              "P\xEBrdorim masa t\xEB p\xEBrshtatshme teknike dhe organizative. P\xEBrdit\xEBsuar m\xEB 1 gusht 2026.",
            ],
          ],
          termsIntro:
            "Kushtet e Përgjithshme të SYNAPTRON GmbH për mandate konsulence, projekti, interim management, auditimi dhe sparring ekspertësh me ndërmarrje dhe subjekte të së drejtës publike.",
          termsVersion:
            "Në fuqi nga 5 gusht 2026 · Versioni gjerman është juridikisht përcaktues.",
          terms: [
            [
              "01 / Fusha dhe përparësia",
              "Këto kushte zbatohen vetëm ndaj ndërmarrjeve dhe subjekteve të së drejtës publike. Ato bëhen pjesë e kontratës kur oferta, porosia ose marrëveshja e mandatit u referohet dhe klientit i është dhënë qasje para lidhjes së kontratës. Marrëveshjet individuale kanë përparësi. Kushtet e ndryshme të klientit vlejnë vetëm nëse SYNAPTRON i pranon shprehimisht me shkrim.",
            ],
            [
              "02 / Kontrata dhe shërbimet",
              "Kontrata lidhet me nënshkrim, konfirmim me shkrim të porosisë ose me fillimin e shërbimeve sipas udhëzimit të klientit. Fusha, rezultatet, afatet, vendi i realizimit dhe pagesa përcaktohen në ofertën ose marrëveshjen përkatëse. Ndryshimet e fushës kërkojnë së paku formë tekstuale dhe mund të ndryshojnë afatet dhe pagesën.",
            ],
            [
              "03 / Realizimi dhe rezultati",
              "SYNAPTRON i kryen shërbimet e dakorduara me kujdes, profesionalisht dhe sipas standardeve të njohura profesionale. Nëse nuk është rënë dakord shprehimisht si detyrim, nuk garantohet rezultat i caktuar ekonomik ose teknik, certifikim, miratim rregullator apo vendim i klientit. Rekomandimet dhe vendimet bazohen në informacionin e disponueshëm në kohën përkatëse.",
            ],
            [
              "04 / Bashkëpunimi i klientit",
              "Klienti siguron në kohë informacione të plota dhe të sakta, qasje, mjete, persona përgjegjës dhe vendime, si dhe njofton për rregullat e sigurisë, compliance dhe lokacionit. Vonesat ose puna shtesë nga mungesa apo vonesa e bashkëpunimit i zgjasin afatet në mënyrë të arsyeshme dhe mund të faturohen veçmas.",
            ],
            [
              "05 / Personeli dhe palët e treta",
              "SYNAPTRON zgjedh personat që kryejnë shërbimet dhe mund të angazhojë punonjës ose nënkontraktorë të kualifikuar. Ndryshimi i personelit lejohet kur ruhet kualifikimi i duhur dhe vazhdimësia e mandatit. SYNAPTRON mbetet përgjegjës për realizimin sipas kontratës.",
            ],
            [
              "06 / Pagesa dhe faturimi",
              "Pagesa dhe modeli i faturimit përcaktohen në marrëveshjen individuale; TVSH-ja ligjore shtohet kur është e detyrueshme. Shpenzimet e miratuara paraprakisht për udhëtim, akomodim dhe palë të treta faturohen veçmas. Faturat paguhen brenda 30 ditësh pa zbritje. Në rast vonese zbatohen kamata dhe të drejtat ligjore.",
            ],
            [
              "07 / Afatet dhe forca madhore",
              "Afatet janë detyruese vetëm kur janë cilësuar shprehimisht si të tilla. Në rast force madhore ose rrethanash jashtë kontrollit të arsyeshëm të një pale, detyrimet e prekura pezullohen për kohëzgjatjen dhe afatet zgjaten në mënyrë të përshtatshme. Palët informojnë menjëherë njëra-tjetrën dhe kufizojnë pasojat sa është e arsyeshme.",
            ],
            [
              "08 / Konfidencialiteti",
              "Palët mbajnë konfidenciale informacionet jo publike tregtare, teknike dhe organizative dhe i përdorin vetëm për realizimin e mandatit. Përjashtohen informacionet që dëshmohen si të njohura më parë, të marra ligjërisht nga një palë e tretë, të bëra publike pa shkelje ose që duhet të zbulohen me ligj. Detyrimi vazhdon pas përfundimit; sekretet tregtare mbrohen sa kohë ruajnë karakterin konfidencial.",
            ],
            [
              "09 / Rezultatet dhe të drejtat",
              "Metodat, modelet, shabllonet, softueri, mjetet dhe know-how ekzistuese mbeten të palës përkatëse. Pas pagesës së plotë, klienti merr një të drejtë joekskluzive, të pakufizuar në kohë dhe territor për përdorimin e brendshëm të rezultateve të krijuara posaçërisht për të. Publikimi, shitja ose nënlicencimi te palët e treta kërkon pëlqimin paraprak të SYNAPTRON.",
            ],
            [
              "10 / Mbrojtja e të dhënave",
              "Palët përpunojnë të dhëna personale sipas ligjit të zbatueshëm, veçanërisht Ligjit Zviceran për Mbrojtjen e të Dhënave (DSG). Klienti mbetet përgjegjës për ligjshmërinë e të dhënave dhe udhëzimeve të ofruara. Kur SYNAPTRON përpunon të dhëna me porosi, palët lidhin paraprakisht marrëveshjen e nevojshme për përpunim. Plotësisht zbatohet edhe deklarata e privatësisë në këtë faqe.",
            ],
            [
              "11 / Përgjegjësia",
              "SYNAPTRON mban përgjegjësi të pakufizuar për dëmet e shkaktuara me dashje ose pakujdesi të rëndë dhe kur ligji kërkon përgjegjësi detyruese. Për aq sa lejohet me ligj, përjashtohet përgjegjësia për pakujdesi të lehtë, persona ndihmës, dëme të tërthorta ose pasuese, fitim të humbur, ndërprerje prodhimi dhe humbje të të dhënave. Klienti mbetet përgjegjës për vendimet afariste, miratimet dhe zbatimin e rekomandimeve.",
            ],
            [
              "12 / Kohëzgjatja dhe përfundimi",
              "Kohëzgjatja dhe afatet e njoftimit përcaktohen në marrëveshjen individuale. Të drejtat detyruese për përfundim, veçanërisht sipas nenit 404 të Kodit Zviceran të Detyrimeve (OR), mbeten të paprekura. Shërbimet e kryera, kostot e shkaktuara dhe detyrimet e marra deri në përfundim duhet të paguhen. Përfundimi në kohë të papërshtatshme mund të sjellë detyrim ligjor për dëmshpërblim.",
            ],
            [
              "13 / Dispozitat përfundimtare",
              "Zbatohet e drejta materiale zvicerane, duke përjashtuar rregullat e konfliktit dhe Konventën e OKB-së për Shitjen Ndërkombëtare të Mallrave. Për aq sa lejohet me ligj, gjykatat në selinë e SYNAPTRON GmbH në Einsiedeln, Kantoni Schwyz, kanë juridiksion ekskluziv. Pavlefshmëria e një dispozite nuk prek pjesën tjetër të kontratës. Në rast mospërputhjeje ndërmjet përkthimeve, mbizotëron versioni gjerman.",
            ],
          ],
        },
        index: "Zgjidhni nj\xEB kapitull.",
        menu: "Indeksi",
        copyright: "\xA9 2026 Synaptron GmbH",
      },
    };
  var bi = ["clarity", "services", "mandates", "approach", "contact"],
    Br = [
      "quality-compliance",
      "product-industrialization",
      "operational-excellence",
      "transformation-interim",
    ],
    qp = {
      de: {
        chapters: [
          "Klarheit",
          "Leistungen",
          "Mandate",
          "Arbeitsweise",
          "Kontakt",
        ],
        nav: ["Leistungen", "Mandate", "Vorgehen", "Kontakt"],
        heroLead:
          "Wir stabilisieren Qualit\xE4t, Industrialisierung und operative Leistung \u2013 und f\xFChren Transformationen bis zum nachweisbaren Ergebnis.",
        heroPrimary: "Herausforderung besprechen",
        heroSecondary: "Leistungsfelder ansehen",
        heroProof: [
          "Automotive \xB7 Maschinenbau \xB7 MedTech",
          "Europa \xB7 Asien \xB7 Nordamerika",
          "Projekt \xB7 Interim \xB7 Audit \xB7 Sparring",
        ],
        proofLabel: "Erfahrung und Mandatsformen",
        mailSubject: "Anfrage an Synaptron \u2013 operative Herausforderung",
        triggerLabel: "Wenn es kritisch wird",
        triggers: [
          "Wenn Abweichungen wiederkehren, Kunden eskalieren oder die Zertifizierungsf\xE4higkeit gef\xE4hrdet ist.",
          "Wenn Anl\xE4ufe instabil bleiben und Produkt-, Prozess- und Freigabelogik auseinanderfallen.",
          "Wenn Nacharbeit, Qualit\xE4tsverluste und fehlende Standards die reale Leistung verdecken.",
          "Wenn Ergebnisdruck und Tagesgesch\xE4ft die Organisation handlungsunf\xE4hig machen.",
        ],
        impact: {
          eyebrow: "02 / Mandatssituationen",
          title: `Wenn operative Verantwortung
entscheidend wird.`,
          intro:
            "Drei typische Ausgangslagen, in denen technische Tiefe und operative F\xFChrung gemeinsam gebraucht werden.",
          caseLabel: "Ausgangslage",
          responsibilityLabel: "Unsere Verantwortung",
          targetLabel: "Ziel im Mandat",
          cases: [
            {
              title: "Kundeneskalation stabilisieren",
              context:
                "Wiederkehrende Qualit\xE4tsprobleme, externe Sortierung und eine Ma\xDFnahmensteuerung ohne belastbare Wirksamkeit.",
              responsibility:
                "Kundenschutz, Ursachenlogik, Clean Point und operative F\xFChrungsroutine in ein gemeinsames System bringen.",
              target:
                "Eskalation kontrollieren, Wiederholung verhindern und interne Verantwortung dauerhaft verankern.",
            },
            {
              title: "Serienanlauf absichern",
              context:
                "Instabiler Hochlauf, wiederkehrende Fehler und widerspr\xFCchliche Aussagen aus FMEA, Pr\xFCfplanung und realem Prozess.",
              responsibility:
                "Produkt- und Prozessrisiko, Validierung, F\xE4higkeit und reale Fehlerentstehung bis zur Freigabe f\xFChren.",
              target:
                "Kontrollierter Hochlauf, belastbare Freigaben und ein Prozess, der ohne zus\xE4tzliche Pr\xFCfschichten stabil bleibt.",
            },
            {
              title: "Transformation steuerbar machen",
              context:
                "Steigender Ergebnisdruck, konkurrierende Ma\xDFnahmen und eine Organisation, die Ver\xE4nderung zus\xE4tzlich zum Tagesgesch\xE4ft betreibt.",
              responsibility:
                "Referenzzustand, Priorit\xE4ten, Entscheidungskadenz und operative Verantwortung in einer F\xFChrungslinie verbinden.",
              target:
                "Stabilisierte Leistung und eine Organisation, die den erreichten Zustand ohne Beraterabh\xE4ngigkeit erh\xE4lt.",
            },
          ],
          experienceTitle: "Operative Erfahrung",
          experience: [
            "Automotive, Maschinenbau und Medizintechnik",
            "Qualit\xE4t, Operations und Transformation",
            "Europa, Asien und Nordamerika",
            "Deutsch, Englisch und Polnisch",
          ],
        },
        approachStatement:
          "Wir beraten nicht von au\xDFen. Wir steigen ein, \xFCbernehmen Verantwortung und hinterlassen eine Organisation, die den erreichten Zustand selbst beherrscht.",
        mandateFormats: {
          title: "Mandatsformen",
          intro: "Der Mandatsrahmen folgt der Aufgabe \u2013 nicht umgekehrt.",
          items: [
            ["Projektmandat", "Abgegrenzte Stabilisierung oder Transformation"],
            ["Interim Management", "Operative F\xFChrung in kritischen Phasen"],
            [
              "Audit & Readiness",
              "Systeml\xFCcken, Nachweise und Zertifizierungsreife",
            ],
            [
              "Experten-Sparring",
              "Unabh\xE4ngige Einordnung und Entscheidungssicherheit",
            ],
          ],
        },
        profile: {
          eyebrow: "Verantwortlicher Ansprechpartner",
          name: "Jaroslaw Lukas Pluschke",
          role: "Managing Director",
          statement:
            "Operative F\xFChrung, Qualit\xE4t und Transformation in internationalen Industrieorganisationen.",
          facts: [
            "Automotive \xB7 Maschinenbau \xB7 Medizintechnik",
            "Qualit\xE4t \xB7 Operations \xB7 Transformation",
            "Europa \xB7 Asien \xB7 Nordamerika",
            "Deutsch \xB7 Englisch \xB7 Polnisch",
          ],
        },
        contactLead:
          "Eine Eskalation, ein instabiler Anlauf oder eine Transformation unter Ergebnisdruck? Im ersten Gespr\xE4ch ordnen wir Ausgangslage, Handlungsdruck und einen sinnvollen Mandatsrahmen ein.",
        contactNote:
          "Direkt, vertraulich und ohne vorbereitete Verkaufspr\xE4sentation.",
        legal: "Rechtliches",
        controls: {
          selectLanguage: "Sprache w\xE4hlen",
          closeIndex: "Index schlie\xDFen",
          closeLegal: "Rechtliches schlie\xDFen",
          previous: "Vorheriges Kapitel",
          next: "N\xE4chstes Kapitel",
        },
      },
      en: {
        chapters: ["Clarity", "Services", "Mandates", "Approach", "Contact"],
        nav: ["Services", "Mandates", "Approach", "Contact"],
        heroLead:
          "We stabilize quality, industrialization and operational performance \u2013 and lead transformations through to proven results.",
        heroPrimary: "Discuss your challenge",
        heroSecondary: "View service areas",
        heroProof: [
          "Automotive \xB7 Machinery \xB7 MedTech",
          "Europe \xB7 Asia \xB7 North America",
          "Project \xB7 Interim \xB7 Audit \xB7 Sparring",
        ],
        proofLabel: "Experience and mandate formats",
        mailSubject: "Synaptron enquiry \u2013 operational challenge",
        triggerLabel: "When it becomes critical",
        triggers: [
          "When deviations recur, customers escalate or certification readiness is at risk.",
          "When launches remain unstable and product, process and release logic fall apart.",
          "When rework, quality losses and missing standards conceal real performance.",
          "When performance pressure and daily operations leave the organization unable to act.",
        ],
        impact: {
          eyebrow: "02 / Mandate situations",
          title: `When operational responsibility
becomes decisive.`,
          intro:
            "Three typical starting points where technical depth and operational leadership are needed together.",
          caseLabel: "Starting point",
          responsibilityLabel: "Our responsibility",
          targetLabel: "Mandate objective",
          cases: [
            {
              title: "Stabilize a customer escalation",
              context:
                "Recurring quality issues, external sorting and action management without reliable evidence of effectiveness.",
              responsibility:
                "Bring customer protection, root-cause logic, clean point and operational leadership into one system.",
              target:
                "Control the escalation, prevent recurrence and embed internal ownership.",
            },
            {
              title: "Secure a series launch",
              context:
                "An unstable ramp-up, recurring defects and conflicting messages from FMEA, inspection planning and the real process.",
              responsibility:
                "Lead product and process risk, validation, capability and actual failure creation through to release.",
              target:
                "A controlled ramp-up, reliable approvals and a process that remains stable without extra inspection layers.",
            },
            {
              title: "Make transformation controllable",
              context:
                "Rising performance pressure, competing actions and an organization running change on top of daily operations.",
              responsibility:
                "Connect reference state, priorities, decision cadence and operational accountability in one line of leadership.",
              target:
                "Stabilized performance and an organization that sustains the achieved state without consultant dependency.",
            },
          ],
          experienceTitle: "Operational experience",
          experience: [
            "Automotive, machinery and medical devices",
            "Quality, operations and transformation",
            "Europe, Asia and North America",
            "German, English and Polish",
          ],
        },
        approachStatement:
          "We do not advise from the outside. We step in, assume responsibility and leave an organization capable of sustaining the achieved state.",
        mandateFormats: {
          title: "Mandate formats",
          intro:
            "The mandate follows the task \u2013 not the other way around.",
          items: [
            ["Project mandate", "Defined stabilization or transformation"],
            ["Interim management", "Operational leadership in critical phases"],
            [
              "Audit & readiness",
              "System gaps, evidence and certification readiness",
            ],
            [
              "Expert sparring",
              "Independent perspective and decision confidence",
            ],
          ],
        },
        profile: {
          eyebrow: "Responsible contact",
          name: "Jaroslaw Lukas Pluschke",
          role: "Managing Director",
          statement:
            "Operational leadership, quality and transformation in international industrial organizations.",
          facts: [
            "Automotive \xB7 Machinery \xB7 Medical devices",
            "Quality \xB7 Operations \xB7 Transformation",
            "Europe \xB7 Asia \xB7 North America",
            "German \xB7 English \xB7 Polish",
          ],
        },
        contactLead:
          "A customer escalation, unstable launch or transformation under performance pressure? In the first conversation, we structure the starting point, urgency and a useful mandate frame.",
        contactNote:
          "Direct, confidential and without a prepared sales presentation.",
        legal: "Legal",
        controls: {
          selectLanguage: "Select language",
          closeIndex: "Close index",
          closeLegal: "Close legal information",
          previous: "Previous chapter",
          next: "Next chapter",
        },
      },
      pl: {
        chapters: [
          "Przejrzysto\u015B\u0107",
          "Us\u0142ugi",
          "Mandaty",
          "Podej\u015Bcie",
          "Kontakt",
        ],
        nav: ["Us\u0142ugi", "Mandaty", "Podej\u015Bcie", "Kontakt"],
        heroLead:
          "Stabilizujemy jako\u015B\u0107, industrializacj\u0119 i wyniki operacyjne \u2013 oraz prowadzimy transformacje do potwierdzonego rezultatu.",
        heroPrimary: "Om\xF3w wyzwanie",
        heroSecondary: "Zobacz obszary us\u0142ug",
        heroProof: [
          "Automotive \xB7 Maszyny \xB7 MedTech",
          "Europa \xB7 Azja \xB7 Ameryka P\xF3\u0142nocna",
          "Projekt \xB7 Interim \xB7 Audyt \xB7 Sparring",
        ],
        proofLabel: "Do\u015Bwiadczenie i formy mandat\xF3w",
        mailSubject: "Zapytanie do Synaptron \u2013 wyzwanie operacyjne",
        triggerLabel: "Gdy sytuacja staje si\u0119 krytyczna",
        triggers: [
          "Gdy niezgodno\u015Bci wracaj\u0105, klienci eskaluj\u0105 lub zagro\u017Cona jest gotowo\u015B\u0107 certyfikacyjna.",
          "Gdy uruchomienia pozostaj\u0105 niestabilne, a logika produktu, procesu i zwolnienia przestaje by\u0107 sp\xF3jna.",
          "Gdy poprawki, straty jako\u015Bci i brak standard\xF3w ukrywaj\u0105 rzeczywist\u0105 wydajno\u015B\u0107.",
          "Gdy presja na wynik i dzia\u0142alno\u015B\u0107 bie\u017C\u0105ca odbieraj\u0105 organizacji zdolno\u015B\u0107 dzia\u0142ania.",
        ],
        impact: {
          eyebrow: "02 / Sytuacje mandatowe",
          title: `Gdy odpowiedzialno\u015B\u0107 operacyjna
staje si\u0119 decyduj\u0105ca.`,
          intro:
            "Trzy typowe sytuacje wyj\u015Bciowe, w kt\xF3rych wiedza techniczna musi \u0142\u0105czy\u0107 si\u0119 z przyw\xF3dztwem operacyjnym.",
          caseLabel: "Sytuacja wyj\u015Bciowa",
          responsibilityLabel: "Nasza odpowiedzialno\u015B\u0107",
          targetLabel: "Cel mandatu",
          cases: [
            {
              title: "Stabilizacja eskalacji klienta",
              context:
                "Powracaj\u0105ce problemy jako\u015Bciowe, sortowanie zewn\u0119trzne i dzia\u0142ania bez wiarygodnego potwierdzenia skuteczno\u015Bci.",
              responsibility:
                "Po\u0142\u0105czenie ochrony klienta, logiki przyczyn, Clean Point i operacyjnej rutyny zarz\u0105dzania.",
              target:
                "Kontrola eskalacji, zapobieganie powt\xF3rzeniom i trwa\u0142e zakotwiczenie odpowiedzialno\u015Bci wewn\u0119trznej.",
            },
            {
              title: "Zabezpieczenie uruchomienia serii",
              context:
                "Niestabilny rozruch, powracaj\u0105ce b\u0142\u0119dy i sprzeczne informacje z FMEA, planu kontroli i rzeczywistego procesu.",
              responsibility:
                "Prowadzenie ryzyka produktu i procesu, walidacji, zdolno\u015Bci oraz realnego powstawania b\u0142\u0119d\xF3w a\u017C do zwolnienia.",
              target:
                "Kontrolowany rozruch, wiarygodne zwolnienia i proces stabilny bez dodatkowych warstw kontroli.",
            },
            {
              title: "Sterowalna transformacja",
              context:
                "Rosn\u0105ca presja na wynik, konkuruj\u0105ce dzia\u0142ania i organizacja realizuj\u0105ca zmian\u0119 dodatkowo do pracy bie\u017C\u0105cej.",
              responsibility:
                "Po\u0142\u0105czenie stanu odniesienia, priorytet\xF3w, rytmu decyzji i odpowiedzialno\u015Bci operacyjnej w jednej linii zarz\u0105dzania.",
              target:
                "Stabilne wyniki i organizacja utrzymuj\u0105ca osi\u0105gni\u0119ty stan bez zale\u017Cno\u015Bci od konsultant\xF3w.",
            },
          ],
          experienceTitle: "Do\u015Bwiadczenie operacyjne",
          experience: [
            "Automotive, maszyny i wyroby medyczne",
            "Jako\u015B\u0107, operacje i transformacja",
            "Europa, Azja i Ameryka P\xF3\u0142nocna",
            "Niemiecki, angielski i polski",
          ],
        },
        approachStatement:
          "Nie doradzamy z zewn\u0105trz. Wchodzimy do organizacji, przejmujemy odpowiedzialno\u015B\u0107 i pozostawiamy zdolno\u015B\u0107 samodzielnego utrzymania osi\u0105gni\u0119tego stanu.",
        mandateFormats: {
          title: "Formy mandat\xF3w",
          intro: "Forma mandatu wynika z zadania \u2013 nie odwrotnie.",
          items: [
            [
              "Mandat projektowy",
              "Okre\u015Blona stabilizacja lub transformacja",
            ],
            [
              "Interim management",
              "Zarz\u0105dzanie operacyjne w fazach krytycznych",
            ],
            [
              "Audyt i gotowo\u015B\u0107",
              "Luki systemowe, dowody i gotowo\u015B\u0107 certyfikacyjna",
            ],
            [
              "Ekspercki sparring",
              "Niezale\u017Cna ocena i pewno\u015B\u0107 decyzji",
            ],
          ],
        },
        profile: {
          eyebrow: "Osoba odpowiedzialna",
          name: "Jaroslaw Lukas Pluschke",
          role: "Managing Director",
          statement:
            "Przyw\xF3dztwo operacyjne, jako\u015B\u0107 i transformacja w mi\u0119dzynarodowych organizacjach przemys\u0142owych.",
          facts: [
            "Automotive \xB7 Maszyny \xB7 Wyroby medyczne",
            "Jako\u015B\u0107 \xB7 Operacje \xB7 Transformacja",
            "Europa \xB7 Azja \xB7 Ameryka P\xF3\u0142nocna",
            "Niemiecki \xB7 Angielski \xB7 Polski",
          ],
        },
        contactLead:
          "Eskalacja klienta, niestabilne uruchomienie lub transformacja pod presj\u0105 wyniku? W pierwszej rozmowie porz\u0105dkujemy sytuacj\u0119 wyj\u015Bciow\u0105, pilno\u015B\u0107 i sensowny zakres mandatu.",
        contactNote:
          "Bezpo\u015Brednio, poufnie i bez przygotowanej prezentacji sprzeda\u017Cowej.",
        legal: "Prawne",
        controls: {
          selectLanguage: "Wybierz j\u0119zyk",
          closeIndex: "Zamknij indeks",
          closeLegal: "Zamknij informacje prawne",
          previous: "Poprzedni rozdzia\u0142",
          next: "Nast\u0119pny rozdzia\u0142",
        },
      },
      sq: {
        chapters: ["Qart\xEBsi", "Sh\xEBrbime", "Mandate", "Qasje", "Kontakt"],
        nav: ["Sh\xEBrbime", "Mandate", "Qasje", "Kontakt"],
        heroLead:
          "Stabilizojm\xEB cil\xEBsin\xEB, industrializimin dhe performanc\xEBn operative \u2013 dhe udh\xEBheqim transformimet deri te rezultati i d\xEBshmuar.",
        heroPrimary: "Diskutoni sfid\xEBn",
        heroSecondary: "Shihni sh\xEBrbimet",
        heroProof: [
          "Automotive \xB7 Makineri \xB7 MedTech",
          "Evrop\xEB \xB7 Azi \xB7 Amerik\xEB e Veriut",
          "Projekt \xB7 Interim \xB7 Auditim \xB7 Sparring",
        ],
        proofLabel: "P\xEBrvoja dhe format e mandatit",
        mailSubject: "K\xEBrkes\xEB p\xEBr Synaptron \u2013 sfid\xEB operative",
        triggerLabel: "Kur situata b\xEBhet kritike",
        triggers: [
          "Kur devijimet p\xEBrs\xEBriten, klient\xEBt eskalojn\xEB ose rrezikohet gatishm\xEBria p\xEBr certifikim.",
          "Kur nisjet mbeten t\xEB paq\xEBndrueshme dhe logjika e produktit, procesit dhe aprovimit ndahet.",
          "Kur ripunimi, humbjet e cil\xEBsis\xEB dhe mungesa e standardeve fshehin performanc\xEBn reale.",
          "Kur presioni i rezultateve dhe puna e p\xEBrditshme e b\xEBjn\xEB organizat\xEBn t\xEB paaft\xEB p\xEBr veprim.",
        ],
        impact: {
          eyebrow: "02 / Situata mandati",
          title: `Kur p\xEBrgjegj\xEBsia operative
b\xEBhet vendimtare.`,
          intro:
            "Tri gjendje tipike fillestare ku thell\xEBsia teknike dhe udh\xEBheqja operative duhen s\xEB bashku.",
          caseLabel: "Gjendja fillestare",
          responsibilityLabel: "P\xEBrgjegj\xEBsia jon\xEB",
          targetLabel: "Q\xEBllimi i mandatit",
          cases: [
            {
              title: "Stabilizimi i eskalimit t\xEB klientit",
              context:
                "Probleme cil\xEBsie q\xEB p\xEBrs\xEBriten, selektim i jasht\xEBm dhe masa pa d\xEBshmi t\xEB besueshme t\xEB efektivitetit.",
              responsibility:
                "Bashkimi i mbrojtjes s\xEB klientit, logjik\xEBs s\xEB shkakut, Clean Point dhe rutin\xEBs operative n\xEB nj\xEB sistem.",
              target:
                "Kontrolli i eskalimit, parandalimi i p\xEBrs\xEBritjes dhe rr\xEBnjosja e p\xEBrgjegj\xEBsis\xEB s\xEB brendshme.",
            },
            {
              title: "Sigurimi i nisjes s\xEB seris\xEB",
              context:
                "Rritje e paq\xEBndrueshme e prodhimit, gabime q\xEB rikthehen dhe mesazhe kontradiktore nga FMEA, plani i kontrollit dhe procesi real.",
              responsibility:
                "Udh\xEBheqja e rrezikut t\xEB produktit dhe procesit, validimit, aft\xEBsis\xEB dhe krijimit real t\xEB gabimit deri te aprovimi.",
              target:
                "Nisje e kontrolluar, aprovime t\xEB besueshme dhe proces stabil pa shtresa shtes\xEB kontrolli.",
            },
            {
              title: "Transformim i kontrolluesh\xEBm",
              context:
                "Presion n\xEB rritje p\xEBr rezultate, masa konkurruese dhe nj\xEB organizat\xEB q\xEB e drejton ndryshimin mbi pun\xEBn e p\xEBrditshme.",
              responsibility:
                "Lidhja e gjendjes referente, prioriteteve, ritmit t\xEB vendimeve dhe p\xEBrgjegj\xEBsis\xEB operative n\xEB nj\xEB linj\xEB udh\xEBheqjeje.",
              target:
                "Performanc\xEB e stabilizuar dhe organizat\xEB q\xEB e ruan gjendjen pa var\xEBsi nga konsulent\xEBt.",
            },
          ],
          experienceTitle: "P\xEBrvoj\xEB operative",
          experience: [
            "Automotive, makineri dhe pajisje mjek\xEBsore",
            "Cil\xEBsi, operacione dhe transformim",
            "Evrop\xEB, Azi dhe Amerik\xEB e Veriut",
            "Gjermanisht, anglisht dhe polonisht",
          ],
        },
        approachStatement:
          "Nuk k\xEBshillojm\xEB nga jasht\xEB. Hyjm\xEB, marrim p\xEBrgjegj\xEBsi dhe l\xEBm\xEB nj\xEB organizat\xEB q\xEB mund ta ruaj\xEB vet\xEB gjendjen e arritur.",
        mandateFormats: {
          title: "Format e mandatit",
          intro: "Korniza e mandatit ndjek detyr\xEBn \u2013 jo anasjelltas.",
          items: [
            ["Mandat projekti", "Stabilizim ose transformim i p\xEBrcaktuar"],
            ["Interim management", "Udh\xEBheqje operative n\xEB faza kritike"],
            [
              "Auditim & gatishm\xEBri",
              "Boshll\xEBqe sistemi, d\xEBshmi dhe gatishm\xEBri certifikimi",
            ],
            [
              "Sparring ekspert\xEBsh",
              "Vler\xEBsim i pavarur dhe siguri n\xEB vendime",
            ],
          ],
        },
        profile: {
          eyebrow: "Personi p\xEBrgjegj\xEBs",
          name: "Jaroslaw Lukas Pluschke",
          role: "Managing Director",
          statement:
            "Udh\xEBheqje operative, cil\xEBsi dhe transformim n\xEB organizata industriale nd\xEBrkomb\xEBtare.",
          facts: [
            "Automotive \xB7 Makineri \xB7 Pajisje mjek\xEBsore",
            "Cil\xEBsi \xB7 Operacione \xB7 Transformim",
            "Evrop\xEB \xB7 Azi \xB7 Amerik\xEB e Veriut",
            "Gjermanisht \xB7 Anglisht \xB7 Polonisht",
          ],
        },
        contactLead:
          "Eskalim klienti, nisje e paq\xEBndrueshme apo transformim n\xEBn presion? N\xEB bised\xEBn e par\xEB qart\xEBsojm\xEB gjendjen, urgjenc\xEBn dhe korniz\xEBn e dobishme t\xEB mandatit.",
        contactNote:
          "Drejtp\xEBrdrejt, n\xEB konfidenc\xEB dhe pa prezantim t\xEB p\xEBrgatitur shitjeje.",
        legal: "Ligjore",
        controls: {
          selectLanguage: "Zgjidhni gjuh\xEBn",
          closeIndex: "Mbyll indeksin",
          closeLegal: "Mbyll informacionin ligjor",
          previous: "Kapitulli i m\xEBparsh\xEBm",
          next: "Kapitulli tjet\xEBr",
        },
      },
    };
  var s = aa(vi(), 1);
  function Qh() {
    return (0, s.jsxs)("span", {
      className: "menu-mark",
      "aria-hidden": "true",
      children: [(0, s.jsx)("i", {}), (0, s.jsx)("i", {})],
    });
  }
  function ja({ text: e }) {
    let t = e.split(`
`);
    return (0, s.jsx)(s.Fragment, {
      children: t.map((a, l) =>
        (0, s.jsxs)(
          "span",
          {
            className: "text-line",
            children: [a, l < t.length - 1 && (0, s.jsx)("br", {})],
          },
          `${a}-${l}`,
        ),
      ),
    });
  }
  function Yr() {
    let [e, t] = (0, ke.useState)("de"),
      [a, l] = (0, ke.useState)(!1),
      [i, n] = (0, ke.useState)(0),
      [u, c] = (0, ke.useState)(!1),
      [r, d] = (0, ke.useState)(null),
      [h, b] = (0, ke.useState)(!1),
      [m, g] = (0, ke.useState)("imprint"),
      A = (0, ke.useRef)(null),
      x = $n[e],
      E = qp[e],
      f = (y, S, T = !1, J = null) => {
        let ve = S === 1 && J !== null ? `/${Br[J]}` : "",
          ut = `#${y}/${bi[S]}${ve}`;
        T
          ? history.replaceState(null, "", ut)
          : history.pushState(null, "", ut);
      },
      o = (y) => {
        (t(y),
          l(!1),
          localStorage.setItem("synaptron-language", y),
          f(y, i, !1, r),
          (document.documentElement.lang = y));
      },
      p = (y) => {
        let S = (y + bi.length) % bi.length;
        (n(S), c(!1), d(null), b(!1), f(e, S));
      },
      v = (y) => {
        (d(y), f(e, 1, !1, y));
      },
      w = () => {
        (d(null), f(e, 1, !0));
      },
      D = `mailto:${kt.email}?subject=${encodeURIComponent(E.mailSubject)}`;
    ((0, ke.useEffect)(() => {
      let y = () => {
        let [S, T, J] = location.hash.slice(1).split("/"),
          ve = localStorage.getItem("synaptron-language"),
          ut = S && S in $n ? S : ve && ve in $n ? ve : "de",
          In = Math.max(0, bi.indexOf(T)),
          Qr = In === 1 ? Br.indexOf(J) : -1;
        (t(ut),
          n(In),
          d(Qr >= 0 ? Qr : null),
          (document.documentElement.lang = ut),
          location.hash || f(ut, In, !0));
      };
      return (
        y(),
        window.addEventListener("popstate", y),
        () => window.removeEventListener("popstate", y)
      );
    }, []),
      (0, ke.useEffect)(() => {
        let y = (S) => {
          if (S.key === "Escape") {
            (c(!1), l(!1), r !== null && w(), b(!1));
            return;
          }
          if (S.key === "Tab" && (u || r !== null || h)) {
            let T = document.querySelector(
                h
                  ? ".legal-modal"
                  : r !== null
                    ? ".capability-detail"
                    : ".index-card",
              ),
              J = T
                ? [...T.querySelectorAll("button,a[href]")].filter(
                    (ve) => !ve.hasAttribute("disabled"),
                  )
                : [];
            if (J.length) {
              let ve = J[0],
                ut = J[J.length - 1];
              S.shiftKey && document.activeElement === ve
                ? (S.preventDefault(), ut.focus())
                : !S.shiftKey &&
                  document.activeElement === ut &&
                  (S.preventDefault(), ve.focus());
            }
            return;
          }
          u ||
            r !== null ||
            a ||
            h ||
            (S.key === "ArrowRight" && p(i + 1),
            S.key === "ArrowLeft" && p(i - 1));
        };
        return (
          window.addEventListener("keydown", y),
          () => window.removeEventListener("keydown", y)
        );
      }, [i, u, r, a, h, e]),
      (0, ke.useEffect)(() => {
        let y = h
          ? ".legal-close"
          : r !== null
            ? ".detail-close"
            : u
              ? ".index-close"
              : "";
        y && document.querySelector(y)?.focus();
      }, [u, r, h]));
    let j = r !== null ? x.services.items[r] : null;
    return (0, s.jsxs)("main", {
      className: `deck-shell chapter-${i}`,
      children: [
        (0, s.jsx)("div", { className: "world", "aria-hidden": "true" }),
        (0, s.jsxs)("header", {
          className: "deck-header",
          children: [
            (0, s.jsxs)("button", {
              className: "menu-link",
              onClick: () => c(!u),
              "aria-expanded": u,
              children: [
                (0, s.jsx)(Qh, {}),
                (0, s.jsx)("span", { children: x.menu }),
              ],
            }),
            (0, s.jsx)("button", {
              className: "brand",
              onClick: () => p(0),
              children: (0, s.jsx)("span", { children: "SYNAPTRON" }),
            }),
            (0, s.jsxs)("div", {
              className: "header-actions",
              children: [
                (0, s.jsx)("nav", {
                  "aria-label": x.menu,
                  children: E.nav.map((y, S) =>
                    (0, s.jsx)(
                      "button",
                      { onClick: () => p(S + 1), children: y },
                      y,
                    ),
                  ),
                }),
                (0, s.jsxs)("div", {
                  className: "language-control",
                  children: [
                    (0, s.jsxs)("button", {
                      className: "language-current",
                      onClick: () => l(!a),
                      "aria-expanded": a,
                      "aria-label": E.controls.selectLanguage,
                      children: [
                        e.toUpperCase(),
                        (0, s.jsx)("span", { children: "\u2304" }),
                      ],
                    }),
                    a &&
                      (0, s.jsx)("div", {
                        className: "language-menu",
                        children: Object.keys(Lr).map((y) =>
                          (0, s.jsxs)(
                            "button",
                            {
                              className: y === e ? "active" : "",
                              onClick: () => o(y),
                              children: [
                                (0, s.jsx)("span", {
                                  children: y.toUpperCase(),
                                }),
                                Lr[y],
                              ],
                            },
                            y,
                          ),
                        ),
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, s.jsxs)("div", {
          className: "deck-stage",
          onTouchStart: (y) => {
            let S = y.touches[0];
            A.current = { x: S.clientX, y: S.clientY };
          },
          onTouchEnd: (y) => {
            let S = A.current;
            if (!S || u || r !== null || h) return;
            let T = y.changedTouches[0],
              J = T.clientX - S.x,
              ve = T.clientY - S.y;
            (Math.abs(J) > 70 &&
              Math.abs(J) > Math.abs(ve) * 1.4 &&
              p(J < 0 ? i + 1 : i - 1),
              (A.current = null));
          },
          children: [
            (0, s.jsx)("section", {
              className: `deck-slide hero-card ${i === 0 ? "active" : ""}`,
              "aria-hidden": i !== 0,
              children: (0, s.jsxs)("div", {
                className: "hero-copy",
                children: [
                  (0, s.jsx)("p", {
                    className: "brand-claim",
                    children: "Turning Complexity into Clarity",
                  }),
                  (0, s.jsxs)("h1", {
                    children: [
                      x.hero.title,
                      (0, s.jsx)("br", {}),
                      (0, s.jsx)("strong", { children: x.hero.accent }),
                    ],
                  }),
                  (0, s.jsx)("span", {
                    className: "hero-lead",
                    children: E.heroLead,
                  }),
                  (0, s.jsxs)("div", {
                    className: "hero-actions",
                    children: [
                      (0, s.jsx)("a", { href: D, children: E.heroPrimary }),
                      (0, s.jsx)("button", {
                        onClick: () => p(1),
                        children: E.heroSecondary,
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className: "hero-proof",
                    "aria-label": E.proofLabel,
                    children: E.heroProof.map((y) =>
                      (0, s.jsx)("span", { children: y }, y),
                    ),
                  }),
                ],
              }),
            }),
            (0, s.jsxs)("section", {
              className: `deck-slide ${i === 1 ? "active" : ""}`,
              "aria-hidden": i !== 1,
              children: [
                (0, s.jsxs)("div", {
                  className: "slide-head",
                  children: [
                    (0, s.jsx)("span", { children: x.services.eyebrow }),
                    (0, s.jsx)("h2", {
                      children: (0, s.jsx)(ja, { text: x.services.title }),
                    }),
                    (0, s.jsx)("p", { children: x.services.intro }),
                  ],
                }),
                (0, s.jsx)("div", {
                  className: "glass-panel capability-panel",
                  children: x.services.items.map((y, S) =>
                    (0, s.jsxs)(
                      "button",
                      {
                        className: "capability-card",
                        onClick: () => v(S),
                        children: [
                          (0, s.jsxs)("small", {
                            children: [
                              String(S + 1).padStart(2, "0"),
                              " / ",
                              E.triggerLabel,
                            ],
                          }),
                          (0, s.jsx)("h3", { children: y.title }),
                          (0, s.jsx)("p", { children: E.triggers[S] }),
                          (0, s.jsx)("span", { children: x.services.open }),
                        ],
                      },
                      y.title,
                    ),
                  ),
                }),
                (0, s.jsx)("p", {
                  className: "slide-note",
                  children: x.services.note,
                }),
              ],
            }),
            (0, s.jsxs)("section", {
              className: `deck-slide impact-slide ${i === 2 ? "active" : ""}`,
              "aria-hidden": i !== 2,
              children: [
                (0, s.jsxs)("div", {
                  className: "slide-head",
                  children: [
                    (0, s.jsx)("span", { children: E.impact.eyebrow }),
                    (0, s.jsx)("h2", {
                      children: (0, s.jsx)(ja, { text: E.impact.title }),
                    }),
                    (0, s.jsx)("p", { children: E.impact.intro }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "impact-layout",
                  children: [
                    (0, s.jsx)("div", {
                      className: "glass-panel impact-cases",
                      children: E.impact.cases.map((y, S) =>
                        (0, s.jsxs)(
                          "article",
                          {
                            children: [
                              (0, s.jsxs)("small", {
                                children: [
                                  String(S + 1).padStart(2, "0"),
                                  " / ",
                                  E.impact.caseLabel,
                                ],
                              }),
                              (0, s.jsx)("h3", { children: y.title }),
                              (0, s.jsx)("p", { children: y.context }),
                              (0, s.jsxs)("dl", {
                                children: [
                                  (0, s.jsx)("dt", {
                                    children: E.impact.responsibilityLabel,
                                  }),
                                  (0, s.jsx)("dd", {
                                    children: y.responsibility,
                                  }),
                                  (0, s.jsx)("dt", {
                                    children: E.impact.targetLabel,
                                  }),
                                  (0, s.jsx)("dd", { children: y.target }),
                                ],
                              }),
                            ],
                          },
                          y.title,
                        ),
                      ),
                    }),
                    (0, s.jsxs)("aside", {
                      className: "glass-panel experience-band",
                      children: [
                        (0, s.jsx)("small", {
                          children: E.impact.experienceTitle,
                        }),
                        E.impact.experience.map((y) =>
                          (0, s.jsx)("span", { children: y }, y),
                        ),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, s.jsxs)("section", {
              className: `deck-slide ${i === 3 ? "active" : ""}`,
              "aria-hidden": i !== 3,
              children: [
                (0, s.jsxs)("div", {
                  className: "slide-head",
                  children: [
                    (0, s.jsx)("span", { children: x.approach.eyebrow }),
                    (0, s.jsx)("h2", {
                      children: (0, s.jsx)(ja, { text: x.approach.title }),
                    }),
                    (0, s.jsx)("p", {
                      className: "approach-statement",
                      children: E.approachStatement,
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "approach-composite",
                  children: [
                    (0, s.jsx)("div", {
                      className:
                        "glass-panel editorial-grid four approach-grid",
                      children: x.approach.items.map(([y, S, T], J) =>
                        (0, s.jsxs)(
                          "article",
                          {
                            children: [
                              (0, s.jsx)("small", {
                                children: String(J + 1).padStart(2, "0"),
                              }),
                              (0, s.jsx)("h3", { children: y }),
                              (0, s.jsx)("p", { children: S }),
                              (0, s.jsx)("strong", { children: T }),
                            ],
                          },
                          y,
                        ),
                      ),
                    }),
                    (0, s.jsxs)("aside", {
                      className: "glass-panel mandate-band",
                      children: [
                        (0, s.jsxs)("div", {
                          children: [
                            (0, s.jsx)("small", {
                              children: E.mandateFormats.title,
                            }),
                            (0, s.jsx)("p", {
                              children: E.mandateFormats.intro,
                            }),
                          ],
                        }),
                        E.mandateFormats.items.map(([y, S]) =>
                          (0, s.jsxs)(
                            "article",
                            {
                              children: [
                                (0, s.jsx)("strong", { children: y }),
                                (0, s.jsx)("span", { children: S }),
                              ],
                            },
                            y,
                          ),
                        ),
                      ],
                    }),
                  ],
                }),
                (0, s.jsx)("a", {
                  className: "deck-cta",
                  href: D,
                  children: x.approach.cta,
                }),
              ],
            }),
            (0, s.jsxs)("section", {
              className: `deck-slide contact-card refined-contact ${i === 4 ? "active" : ""}`,
              "aria-hidden": i !== 4,
              children: [
                (0, s.jsxs)("div", {
                  className: "contact-copy",
                  children: [
                    (0, s.jsx)("span", { children: x.contact.eyebrow }),
                    (0, s.jsx)("p", { children: x.contact.overline }),
                    (0, s.jsx)("h2", {
                      children: (0, s.jsx)(ja, { text: x.contact.title }),
                    }),
                    (0, s.jsxs)("div", {
                      className: "contact-context",
                      children: [
                        (0, s.jsx)("p", { children: E.contactLead }),
                        (0, s.jsx)("strong", { children: E.contactNote }),
                      ],
                    }),
                    (0, s.jsx)("a", { href: D, children: x.contact.cta }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "glass-panel profile-card",
                  children: [
                    (0, s.jsx)("div", {
                      className: "profile-photo",
                      children: (0, s.jsx)("img", {
                        src: "/jaroslaw-pluschke-restored.webp",
                        alt: E.profile.name,
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className: "profile-body",
                      children: [
                        (0, s.jsx)("small", { children: E.profile.eyebrow }),
                        (0, s.jsx)("h3", { children: E.profile.name }),
                        (0, s.jsx)("em", { children: E.profile.role }),
                        (0, s.jsx)("p", { children: E.profile.statement }),
                        (0, s.jsx)("ul", {
                          children: E.profile.facts.map((y) =>
                            (0, s.jsx)("li", { children: y }, y),
                          ),
                        }),
                        (0, s.jsxs)("div", {
                          className: "profile-contact",
                          children: [
                            (0, s.jsx)("a", { href: D, children: kt.email }),
                            (0, s.jsx)("a", {
                              href: "tel:+41765122851",
                              children: kt.phone,
                            }),
                            (0, s.jsx)("span", { children: x.contact.place }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        u &&
          (0, s.jsx)("div", {
            className: "index-overlay",
            onMouseDown: (y) => {
              y.target === y.currentTarget && c(!1);
            },
            children: (0, s.jsxs)("div", {
              className: "index-card",
              onMouseDown: (y) => y.stopPropagation(),
              children: [
                (0, s.jsxs)("div", {
                  children: [
                    (0, s.jsxs)("span", { children: ["Synaptron / ", x.menu] }),
                    (0, s.jsx)("h2", { children: x.index }),
                  ],
                }),
                (0, s.jsx)("ol", {
                  children: E.chapters.map((y, S) =>
                    (0, s.jsx)(
                      "li",
                      {
                        children: (0, s.jsxs)("button", {
                          onClick: () => p(S),
                          children: [
                            (0, s.jsx)("span", {
                              children: String(S + 1).padStart(2, "0"),
                            }),
                            (0, s.jsx)("strong", { children: y }),
                          ],
                        }),
                      },
                      y,
                    ),
                  ),
                }),
                (0, s.jsx)("button", {
                  className: "index-close",
                  onClick: () => c(!1),
                  "aria-label": E.controls.closeIndex,
                  children: "\xD7",
                }),
              ],
            }),
          }),
        j &&
          r !== null &&
          (0, s.jsx)("div", {
            className: "capability-overlay",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": j.title,
            onMouseDown: (y) => {
              y.target === y.currentTarget && w();
            },
            children: (0, s.jsxs)("div", {
              className: "capability-detail service-detail glass-panel",
              onMouseDown: (y) => y.stopPropagation(),
              children: [
                (0, s.jsxs)("header", {
                  children: [
                    (0, s.jsxs)("span", {
                      children: [
                        String(r + 1).padStart(2, "0"),
                        " /",
                        " ",
                        x.services.dialog[0],
                      ],
                    }),
                    (0, s.jsx)("h2", { children: j.title }),
                    (0, s.jsx)("p", { children: j.teaser }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "service-grid",
                  children: [
                    (0, s.jsxs)("article", {
                      children: [
                        (0, s.jsx)("small", { children: x.services.dialog[1] }),
                        (0, s.jsx)("p", { children: j.situation }),
                      ],
                    }),
                    (0, s.jsxs)("article", {
                      children: [
                        (0, s.jsx)("small", { children: x.services.dialog[2] }),
                        (0, s.jsx)("p", { children: j.mandate }),
                      ],
                    }),
                    (0, s.jsxs)("article", {
                      className: "service-list",
                      children: [
                        (0, s.jsx)("small", { children: x.services.dialog[3] }),
                        (0, s.jsx)("ul", {
                          children: j.services.map((y) =>
                            (0, s.jsx)("li", { children: y }, y),
                          ),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("article", {
                      className: "service-result",
                      children: [
                        (0, s.jsx)("small", { children: x.services.dialog[4] }),
                        (0, s.jsx)("p", { children: j.result }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("footer", {
                  children: [
                    (0, s.jsxs)("div", {
                      children: [
                        (0, s.jsx)("small", { children: x.services.dialog[5] }),
                        (0, s.jsx)("span", { children: j.expertise }),
                      ],
                    }),
                    (0, s.jsx)("a", {
                      href: D,
                      children: x.services.dialog[6],
                    }),
                  ],
                }),
                (0, s.jsx)("button", {
                  className: "detail-close",
                  onClick: w,
                  "aria-label": x.services.dialog[7],
                  children: "\xD7",
                }),
              ],
            }),
          }),
        h &&
          (0, s.jsx)("div", {
            className: "capability-overlay legal-overlay",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": x.legal.title,
            onMouseDown: (y) => {
              y.target === y.currentTarget && b(!1);
            },
            children: (0, s.jsxs)("div", {
              className: "legal-modal glass-panel",
              onMouseDown: (y) => y.stopPropagation(),
              children: [
                (0, s.jsxs)("header", {
                  children: [
                    (0, s.jsx)("span", { children: x.legal.eyebrow }),
                    (0, s.jsx)("h2", {
                      children: (0, s.jsx)(ja, { text: x.legal.title }),
                    }),
                    (0, s.jsxs)("div", {
                      className: "legal-tabs",
                      children: [
                        (0, s.jsx)("button", {
                          className: m === "imprint" ? "active" : "",
                          onClick: () => g("imprint"),
                          children: x.legal.tabs[0],
                        }),
                        (0, s.jsx)("button", {
                          className: m === "privacy" ? "active" : "",
                          onClick: () => g("privacy"),
                          children: x.legal.tabs[1],
                        }),
                        (0, s.jsx)("button", {
                          className: m === "terms" ? "active" : "",
                          onClick: () => g("terms"),
                          children: x.legal.tabs[2],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsx)("div", {
                  className: "legal-scroll",
                  children:
                    m === "imprint"
                      ? (0, s.jsxs)("div", {
                          className: "legal-panel imprint",
                          children: [
                            (0, s.jsxs)("article", {
                              children: [
                                (0, s.jsx)("small", {
                                  children: x.legal.labels[0],
                                }),
                                (0, s.jsxs)("p", {
                                  children: [
                                    (0, s.jsx)("strong", {
                                      children: kt.address[0],
                                    }),
                                    (0, s.jsx)("br", {}),
                                    kt.address[1],
                                    (0, s.jsx)("br", {}),
                                    kt.address[2],
                                    (0, s.jsx)("br", {}),
                                    e === "de"
                                      ? "Schweiz"
                                      : e === "pl"
                                        ? "Szwajcaria"
                                        : e === "sq"
                                          ? "Zvic\xEBr"
                                          : "Switzerland",
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("article", {
                              children: [
                                (0, s.jsx)("small", {
                                  children: x.legal.labels[1],
                                }),
                                (0, s.jsx)("p", {
                                  children: (0, s.jsx)(ja, {
                                    text: x.legal.representative,
                                  }),
                                }),
                              ],
                            }),
                            (0, s.jsxs)("article", {
                              children: [
                                (0, s.jsx)("small", {
                                  children: x.legal.labels[2],
                                }),
                                (0, s.jsx)("p", {
                                  children: (0, s.jsx)(ja, {
                                    text: x.legal.registration,
                                  }),
                                }),
                              ],
                            }),
                            (0, s.jsxs)("article", {
                              children: [
                                (0, s.jsx)("small", {
                                  children: x.legal.labels[3],
                                }),
                                (0, s.jsxs)("p", {
                                  children: [
                                    (0, s.jsx)("a", {
                                      href: D,
                                      children: kt.email,
                                    }),
                                    (0, s.jsx)("br", {}),
                                    (0, s.jsx)("a", {
                                      href: "tel:+41765122851",
                                      children: kt.phone,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        })
                      : m === "privacy"
                        ? (0, s.jsx)("div", {
                            className: "legal-panel privacy",
                            children: x.legal.privacy.map(([y, S], T) =>
                              (0, s.jsxs)(
                                "article",
                                {
                                  className: T === 6 ? "privacy-last" : "",
                                  children: [
                                    (0, s.jsx)("small", { children: y }),
                                    (0, s.jsx)("p", { children: S }),
                                  ],
                                },
                                y,
                              ),
                            ),
                          })
                        : (0, s.jsxs)("div", {
                            className: "legal-terms",
                            children: [
                              (0, s.jsxs)("div", {
                                className: "terms-intro",
                                children: [
                                  (0, s.jsx)("strong", {
                                    children: x.legal.termsIntro,
                                  }),
                                  (0, s.jsx)("span", {
                                    children: x.legal.termsVersion,
                                  }),
                                ],
                              }),
                              (0, s.jsx)("div", {
                                className: "legal-panel terms",
                                children: x.legal.terms.map(([y, S]) =>
                                  (0, s.jsxs)(
                                    "article",
                                    {
                                      children: [
                                        (0, s.jsx)("small", { children: y }),
                                        (0, s.jsx)("p", { children: S }),
                                      ],
                                    },
                                    y,
                                  ),
                                ),
                              }),
                            ],
                          }),
                }),
                (0, s.jsx)("button", {
                  className: "legal-close",
                  onClick: () => b(!1),
                  "aria-label": E.controls.closeLegal,
                  children: "\xD7",
                }),
              ],
            }),
          }),
        (0, s.jsxs)("footer", {
          className: "deck-controls",
          children: [
            (0, s.jsx)("span", {
              className: "copyright",
              children: x.copyright,
            }),
            (0, s.jsx)("button", {
              className: "footer-legal",
              onClick: () => b(!0),
              children: E.legal,
            }),
            (0, s.jsx)("div", {
              className: "progress",
              "aria-hidden": "true",
              children: (0, s.jsx)("i", {
                style: { width: `${((i + 1) / E.chapters.length) * 100}%` },
              }),
            }),
            (0, s.jsxs)("div", {
              className: "counter",
              children: [
                String(i + 1).padStart(2, "0"),
                " /",
                " ",
                String(E.chapters.length).padStart(2, "0"),
              ],
            }),
            (0, s.jsx)("button", {
              onClick: () => p(i - 1),
              "aria-label": E.controls.previous,
              children: "\u2190",
            }),
            (0, s.jsx)("button", {
              onClick: () => p(i + 1),
              "aria-label": E.controls.next,
              children: "\u2192",
            }),
          ],
        }),
      ],
    });
  }
  var Gr = aa(vi(), 1),
    Qp = document.getElementById("root");
  if (!Qp) throw new Error("Synaptron application root is missing.");
  (0, Gp.createRoot)(Qp).render(
    (0, Gr.jsx)(Yp.default.StrictMode, { children: (0, Gr.jsx)(Yr, {}) }),
  );
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
