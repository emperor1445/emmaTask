var hd = e => {
    throw TypeError(e)
};
var na = (e, t, n) => t.has(e) || hd("Cannot " + n);
var _ = (e, t, n) => (na(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
    le = (e, t, n) => t.has(e) ? hd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
    ne = (e, t, n, r) => (na(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n),
    Ve = (e, t, n) => (na(e, t, "access private method"), n);
var ti = (e, t, n, r) => ({
    set _(s) {
        ne(e, t, s, n)
    },
    get _() {
        return _(e, t, r)
    }
});

function Gv(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const s in r)
                if (s !== "default" && !(s in e)) {
                    const o = Object.getOwnPropertyDescriptor(r, s);
                    o && Object.defineProperty(e, s, o.get ? o : {
                        enumerable: !0,
                        get: () => r[s]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
    new MutationObserver(s => {
        for (const o of s)
            if (o.type === "childList")
                for (const i of o.addedNodes) i.tagName === "LINK" && i.rel === "modulepreload" && r(i)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(s) {
        const o = {};
        return s.integrity && (o.integrity = s.integrity), s.referrerPolicy && (o.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? o.credentials = "include" : s.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o
    }

    function r(s) {
        if (s.ep) return;
        s.ep = !0;
        const o = n(s);
        fetch(s.href, o)
    }
})();

function Cp(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Np = {
        exports: {}
    },
    Nl = {},
    kp = {
        exports: {}
    },
    se = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Uo = Symbol.for("react.element"),
    Yv = Symbol.for("react.portal"),
    qv = Symbol.for("react.fragment"),
    Xv = Symbol.for("react.strict_mode"),
    Zv = Symbol.for("react.profiler"),
    Jv = Symbol.for("react.provider"),
    ey = Symbol.for("react.context"),
    ty = Symbol.for("react.forward_ref"),
    ny = Symbol.for("react.suspense"),
    ry = Symbol.for("react.memo"),
    sy = Symbol.for("react.lazy"),
    md = Symbol.iterator;

function oy(e) {
    return e === null || typeof e != "object" ? null : (e = md && e[md] || e["@@iterator"], typeof e == "function" ? e : null)
}
var jp = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    Pp = Object.assign,
    Tp = {};

function ks(e, t, n) {
    this.props = e, this.context = t, this.refs = Tp, this.updater = n || jp
}
ks.prototype.isReactComponent = {};
ks.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
ks.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function Rp() {}
Rp.prototype = ks.prototype;

function qu(e, t, n) {
    this.props = e, this.context = t, this.refs = Tp, this.updater = n || jp
}
var Xu = qu.prototype = new Rp;
Xu.constructor = qu;
Pp(Xu, ks.prototype);
Xu.isPureReactComponent = !0;
var gd = Array.isArray,
    _p = Object.prototype.hasOwnProperty,
    Zu = {
        current: null
    },
    Ap = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Op(e, t, n) {
    var r, s = {},
        o = null,
        i = null;
    if (t != null)
        for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) _p.call(t, r) && !Ap.hasOwnProperty(r) && (s[r] = t[r]);
    var l = arguments.length - 2;
    if (l === 1) s.children = n;
    else if (1 < l) {
        for (var a = Array(l), c = 0; c < l; c++) a[c] = arguments[c + 2];
        s.children = a
    }
    if (e && e.defaultProps)
        for (r in l = e.defaultProps, l) s[r] === void 0 && (s[r] = l[r]);
    return {
        $$typeof: Uo,
        type: e,
        key: o,
        ref: i,
        props: s,
        _owner: Zu.current
    }
}

function iy(e, t) {
    return {
        $$typeof: Uo,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function Ju(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Uo
}

function ly(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var vd = /\/+/g;

function ra(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? ly("" + e.key) : t.toString(36)
}

function ji(e, t, n, r, s) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var i = !1;
    if (e === null) i = !0;
    else switch (o) {
        case "string":
        case "number":
            i = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case Uo:
                case Yv:
                    i = !0
            }
    }
    if (i) return i = e, s = s(i), e = r === "" ? "." + ra(i, 0) : r, gd(s) ? (n = "", e != null && (n = e.replace(vd, "$&/") + "/"), ji(s, t, n, "", function(c) {
        return c
    })) : s != null && (Ju(s) && (s = iy(s, n + (!s.key || i && i.key === s.key ? "" : ("" + s.key).replace(vd, "$&/") + "/") + e)), t.push(s)), 1;
    if (i = 0, r = r === "" ? "." : r + ":", gd(e))
        for (var l = 0; l < e.length; l++) {
            o = e[l];
            var a = r + ra(o, l);
            i += ji(o, t, n, a, s)
        } else if (a = oy(e), typeof a == "function")
            for (e = a.call(e), l = 0; !(o = e.next()).done;) o = o.value, a = r + ra(o, l++), i += ji(o, t, n, a, s);
        else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return i
}

function ni(e, t, n) {
    if (e == null) return e;
    var r = [],
        s = 0;
    return ji(e, r, "", "", function(o) {
        return t.call(n, o, s++)
    }), r
}

function ay(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var Je = {
        current: null
    },
    Pi = {
        transition: null
    },
    uy = {
        ReactCurrentDispatcher: Je,
        ReactCurrentBatchConfig: Pi,
        ReactCurrentOwner: Zu
    };

function Fp() {
    throw Error("act(...) is not supported in production builds of React.")
}
se.Children = {
    map: ni,
    forEach: function(e, t, n) {
        ni(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return ni(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return ni(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Ju(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
se.Component = ks;
se.Fragment = qv;
se.Profiler = Zv;
se.PureComponent = qu;
se.StrictMode = Xv;
se.Suspense = ny;
se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uy;
se.act = Fp;
se.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Pp({}, e.props),
        s = e.key,
        o = e.ref,
        i = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref, i = Zu.current), t.key !== void 0 && (s = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
        for (a in t) _p.call(t, a) && !Ap.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
    }
    var a = arguments.length - 2;
    if (a === 1) r.children = n;
    else if (1 < a) {
        l = Array(a);
        for (var c = 0; c < a; c++) l[c] = arguments[c + 2];
        r.children = l
    }
    return {
        $$typeof: Uo,
        type: e.type,
        key: s,
        ref: o,
        props: r,
        _owner: i
    }
};
se.createContext = function(e) {
    return e = {
        $$typeof: ey,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: Jv,
        _context: e
    }, e.Consumer = e
};
se.createElement = Op;
se.createFactory = function(e) {
    var t = Op.bind(null, e);
    return t.type = e, t
};
se.createRef = function() {
    return {
        current: null
    }
};
se.forwardRef = function(e) {
    return {
        $$typeof: ty,
        render: e
    }
};
se.isValidElement = Ju;
se.lazy = function(e) {
    return {
        $$typeof: sy,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: ay
    }
};
se.memo = function(e, t) {
    return {
        $$typeof: ry,
        type: e,
        compare: t === void 0 ? null : t
    }
};
se.startTransition = function(e) {
    var t = Pi.transition;
    Pi.transition = {};
    try {
        e()
    } finally {
        Pi.transition = t
    }
};
se.unstable_act = Fp;
se.useCallback = function(e, t) {
    return Je.current.useCallback(e, t)
};
se.useContext = function(e) {
    return Je.current.useContext(e)
};
se.useDebugValue = function() {};
se.useDeferredValue = function(e) {
    return Je.current.useDeferredValue(e)
};
se.useEffect = function(e, t) {
    return Je.current.useEffect(e, t)
};
se.useId = function() {
    return Je.current.useId()
};
se.useImperativeHandle = function(e, t, n) {
    return Je.current.useImperativeHandle(e, t, n)
};
se.useInsertionEffect = function(e, t) {
    return Je.current.useInsertionEffect(e, t)
};
se.useLayoutEffect = function(e, t) {
    return Je.current.useLayoutEffect(e, t)
};
se.useMemo = function(e, t) {
    return Je.current.useMemo(e, t)
};
se.useReducer = function(e, t, n) {
    return Je.current.useReducer(e, t, n)
};
se.useRef = function(e) {
    return Je.current.useRef(e)
};
se.useState = function(e) {
    return Je.current.useState(e)
};
se.useSyncExternalStore = function(e, t, n) {
    return Je.current.useSyncExternalStore(e, t, n)
};
se.useTransition = function() {
    return Je.current.useTransition()
};
se.version = "18.3.1";
kp.exports = se;
var x = kp.exports;
const A = Cp(x),
    cy = Gv({
        __proto__: null,
        default: A
    }, [x]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dy = x,
    fy = Symbol.for("react.element"),
    py = Symbol.for("react.fragment"),
    hy = Object.prototype.hasOwnProperty,
    my = dy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    gy = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Mp(e, t, n) {
    var r, s = {},
        o = null,
        i = null;
    n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
    for (r in t) hy.call(t, r) && !gy.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: fy,
        type: e,
        key: o,
        ref: i,
        props: s,
        _owner: my.current
    }
}
Nl.Fragment = py;
Nl.jsx = Mp;
Nl.jsxs = Mp;
Np.exports = Nl;
var u = Np.exports,
    Lp = {
        exports: {}
    },
    yt = {},
    Dp = {
        exports: {}
    },
    Ip = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, D) {
        var Q = k.length;
        k.push(D);
        e: for (; 0 < Q;) {
            var W = Q - 1 >>> 1,
                Y = k[W];
            if (0 < s(Y, D)) k[W] = D, k[Q] = Y, Q = W;
            else break e
        }
    }

    function n(k) {
        return k.length === 0 ? null : k[0]
    }

    function r(k) {
        if (k.length === 0) return null;
        var D = k[0],
            Q = k.pop();
        if (Q !== D) {
            k[0] = Q;
            e: for (var W = 0, Y = k.length, re = Y >>> 1; W < re;) {
                var ce = 2 * (W + 1) - 1,
                    Ke = k[ce],
                    oe = ce + 1,
                    nt = k[oe];
                if (0 > s(Ke, Q)) oe < Y && 0 > s(nt, Ke) ? (k[W] = nt, k[oe] = Q, W = oe) : (k[W] = Ke, k[ce] = Q, W = ce);
                else if (oe < Y && 0 > s(nt, Q)) k[W] = nt, k[oe] = Q, W = oe;
                else break e
            }
        }
        return D
    }

    function s(k, D) {
        var Q = k.sortIndex - D.sortIndex;
        return Q !== 0 ? Q : k.id - D.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var i = Date,
            l = i.now();
        e.unstable_now = function() {
            return i.now() - l
        }
    }
    var a = [],
        c = [],
        p = 1,
        f = null,
        d = 3,
        y = !1,
        w = !1,
        v = !1,
        b = typeof setTimeout == "function" ? setTimeout : null,
        m = typeof clearTimeout == "function" ? clearTimeout : null,
        h = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function g(k) {
        for (var D = n(c); D !== null;) {
            if (D.callback === null) r(c);
            else if (D.startTime <= k) r(c), D.sortIndex = D.expirationTime, t(a, D);
            else break;
            D = n(c)
        }
    }

    function E(k) {
        if (v = !1, g(k), !w)
            if (n(a) !== null) w = !0, K(C);
            else {
                var D = n(c);
                D !== null && Z(E, D.startTime - k)
            }
    }

    function C(k, D) {
        w = !1, v && (v = !1, m(R), R = -1), y = !0;
        var Q = d;
        try {
            for (g(D), f = n(a); f !== null && (!(f.expirationTime > D) || k && !X());) {
                var W = f.callback;
                if (typeof W == "function") {
                    f.callback = null, d = f.priorityLevel;
                    var Y = W(f.expirationTime <= D);
                    D = e.unstable_now(), typeof Y == "function" ? f.callback = Y : f === n(a) && r(a), g(D)
                } else r(a);
                f = n(a)
            }
            if (f !== null) var re = !0;
            else {
                var ce = n(c);
                ce !== null && Z(E, ce.startTime - D), re = !1
            }
            return re
        } finally {
            f = null, d = Q, y = !1
        }
    }
    var j = !1,
        T = null,
        R = -1,
        B = 5,
        I = -1;

    function X() {
        return !(e.unstable_now() - I < B)
    }

    function O() {
        if (T !== null) {
            var k = e.unstable_now();
            I = k;
            var D = !0;
            try {
                D = T(!0, k)
            } finally {
                D ? U() : (j = !1, T = null)
            }
        } else j = !1
    }
    var U;
    if (typeof h == "function") U = function() {
        h(O)
    };
    else if (typeof MessageChannel < "u") {
        var L = new MessageChannel,
            G = L.port2;
        L.port1.onmessage = O, U = function() {
            G.postMessage(null)
        }
    } else U = function() {
        b(O, 0)
    };

    function K(k) {
        T = k, j || (j = !0, U())
    }

    function Z(k, D) {
        R = b(function() {
            k(e.unstable_now())
        }, D)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(k) {
        k.callback = null
    }, e.unstable_continueExecution = function() {
        w || y || (w = !0, K(C))
    }, e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < k ? Math.floor(1e3 / k) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return d
    }, e.unstable_getFirstCallbackNode = function() {
        return n(a)
    }, e.unstable_next = function(k) {
        switch (d) {
            case 1:
            case 2:
            case 3:
                var D = 3;
                break;
            default:
                D = d
        }
        var Q = d;
        d = D;
        try {
            return k()
        } finally {
            d = Q
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(k, D) {
        switch (k) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                k = 3
        }
        var Q = d;
        d = k;
        try {
            return D()
        } finally {
            d = Q
        }
    }, e.unstable_scheduleCallback = function(k, D, Q) {
        var W = e.unstable_now();
        switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? W + Q : W) : Q = W, k) {
            case 1:
                var Y = -1;
                break;
            case 2:
                Y = 250;
                break;
            case 5:
                Y = 1073741823;
                break;
            case 4:
                Y = 1e4;
                break;
            default:
                Y = 5e3
        }
        return Y = Q + Y, k = {
            id: p++,
            callback: D,
            priorityLevel: k,
            startTime: Q,
            expirationTime: Y,
            sortIndex: -1
        }, Q > W ? (k.sortIndex = Q, t(c, k), n(a) === null && k === n(c) && (v ? (m(R), R = -1) : v = !0, Z(E, Q - W))) : (k.sortIndex = Y, t(a, k), w || y || (w = !0, K(C))), k
    }, e.unstable_shouldYield = X, e.unstable_wrapCallback = function(k) {
        var D = d;
        return function() {
            var Q = d;
            d = D;
            try {
                return k.apply(this, arguments)
            } finally {
                d = Q
            }
        }
    }
})(Ip);
Dp.exports = Ip;
var vy = Dp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yy = x,
    vt = vy;

function F(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var zp = new Set,
    vo = {};

function Rr(e, t) {
    gs(e, t), gs(e + "Capture", t)
}

function gs(e, t) {
    for (vo[e] = t, e = 0; e < t.length; e++) zp.add(t[e])
}
var vn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    Va = Object.prototype.hasOwnProperty,
    xy = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    yd = {},
    xd = {};

function wy(e) {
    return Va.call(xd, e) ? !0 : Va.call(yd, e) ? !1 : xy.test(e) ? xd[e] = !0 : (yd[e] = !0, !1)
}

function by(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function Sy(e, t, n, r) {
    if (t === null || typeof t > "u" || by(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function et(e, t, n, r, s, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i
}
var $e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    $e[e] = new et(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    $e[t] = new et(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    $e[e] = new et(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    $e[e] = new et(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    $e[e] = new et(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    $e[e] = new et(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    $e[e] = new et(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    $e[e] = new et(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    $e[e] = new et(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var ec = /[\-:]([a-z])/g;

function tc(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(ec, tc);
    $e[t] = new et(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ec, tc);
    $e[t] = new et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ec, tc);
    $e[t] = new et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    $e[e] = new et(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
$e.xlinkHref = new et("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    $e[e] = new et(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function nc(e, t, n, r) {
    var s = $e.hasOwnProperty(t) ? $e[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Sy(t, n, s, r) && (n = null), r || s === null ? wy(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var En = yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    ri = Symbol.for("react.element"),
    zr = Symbol.for("react.portal"),
    $r = Symbol.for("react.fragment"),
    rc = Symbol.for("react.strict_mode"),
    Ua = Symbol.for("react.profiler"),
    $p = Symbol.for("react.provider"),
    Vp = Symbol.for("react.context"),
    sc = Symbol.for("react.forward_ref"),
    Ba = Symbol.for("react.suspense"),
    Wa = Symbol.for("react.suspense_list"),
    oc = Symbol.for("react.memo"),
    An = Symbol.for("react.lazy"),
    Up = Symbol.for("react.offscreen"),
    wd = Symbol.iterator;

function Ls(e) {
    return e === null || typeof e != "object" ? null : (e = wd && e[wd] || e["@@iterator"], typeof e == "function" ? e : null)
}
var be = Object.assign,
    sa;

function Gs(e) {
    if (sa === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        sa = t && t[1] || ""
    }
    return `
` + sa + e
}
var oa = !1;

function ia(e, t) {
    if (!e || oa) return "";
    oa = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (c) {
                    var r = c
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (c) {
                    r = c
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (c) {
                r = c
            }
            e()
        }
    } catch (c) {
        if (c && r && typeof c.stack == "string") {
            for (var s = c.stack.split(`
`), o = r.stack.split(`
`), i = s.length - 1, l = o.length - 1; 1 <= i && 0 <= l && s[i] !== o[l];) l--;
            for (; 1 <= i && 0 <= l; i--, l--)
                if (s[i] !== o[l]) {
                    if (i !== 1 || l !== 1)
                        do
                            if (i--, l--, 0 > l || s[i] !== o[l]) {
                                var a = `
` + s[i].replace(" at new ", " at ");
                                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a
                            }
                    while (1 <= i && 0 <= l);
                    break
                }
        }
    } finally {
        oa = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Gs(e) : ""
}

function Ey(e) {
    switch (e.tag) {
        case 5:
            return Gs(e.type);
        case 16:
            return Gs("Lazy");
        case 13:
            return Gs("Suspense");
        case 19:
            return Gs("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = ia(e.type, !1), e;
        case 11:
            return e = ia(e.type.render, !1), e;
        case 1:
            return e = ia(e.type, !0), e;
        default:
            return ""
    }
}

function Ha(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case $r:
            return "Fragment";
        case zr:
            return "Portal";
        case Ua:
            return "Profiler";
        case rc:
            return "StrictMode";
        case Ba:
            return "Suspense";
        case Wa:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case Vp:
            return (e.displayName || "Context") + ".Consumer";
        case $p:
            return (e._context.displayName || "Context") + ".Provider";
        case sc:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case oc:
            return t = e.displayName || null, t !== null ? t : Ha(e.type) || "Memo";
        case An:
            t = e._payload, e = e._init;
            try {
                return Ha(e(t))
            } catch {}
    }
    return null
}

function Cy(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Ha(t);
        case 8:
            return t === rc ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function") return t.displayName || t.name || null;
            if (typeof t == "string") return t
    }
    return null
}

function tr(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function Bp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function Ny(e) {
    var t = Bp(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var s = n.get,
            o = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(i) {
                r = "" + i, o.call(this, i)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(i) {
                r = "" + i
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function si(e) {
    e._valueTracker || (e._valueTracker = Ny(e))
}

function Wp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = Bp(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function Wi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function Qa(e, t) {
    var n = t.checked;
    return be({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function bd(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = tr(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function Hp(e, t) {
    t = t.checked, t != null && nc(e, "checked", t, !1)
}

function Ka(e, t) {
    Hp(e, t);
    var n = tr(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Ga(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ga(e, t.type, tr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function Sd(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function Ga(e, t, n) {
    (t !== "number" || Wi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Ys = Array.isArray;

function Xr(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
        for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + tr(n), t = null, s = 0; s < e.length; s++) {
            if (e[s].value === n) {
                e[s].selected = !0, r && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}

function Ya(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(F(91));
    return be({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function Ed(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(F(92));
            if (Ys(n)) {
                if (1 < n.length) throw Error(F(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: tr(n)
    }
}

function Qp(e, t) {
    var n = tr(t.value),
        r = tr(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function Cd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function Kp(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function qa(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Kp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var oi, Gp = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, s)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (oi = oi || document.createElement("div"), oi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = oi.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function yo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var no = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    },
    ky = ["Webkit", "ms", "Moz", "O"];
Object.keys(no).forEach(function(e) {
    ky.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), no[t] = no[e]
    })
});

function Yp(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || no.hasOwnProperty(e) && no[e] ? ("" + t).trim() : t + "px"
}

function qp(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                s = Yp(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s
        }
}
var jy = be({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});

function Xa(e, t) {
    if (t) {
        if (jy[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(F(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(F(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(F(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(F(62))
    }
}

function Za(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
            return !0
    }
}
var Ja = null;

function ic(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var eu = null,
    Zr = null,
    Jr = null;

function Nd(e) {
    if (e = Ho(e)) {
        if (typeof eu != "function") throw Error(F(280));
        var t = e.stateNode;
        t && (t = Rl(t), eu(e.stateNode, e.type, t))
    }
}

function Xp(e) {
    Zr ? Jr ? Jr.push(e) : Jr = [e] : Zr = e
}

function Zp() {
    if (Zr) {
        var e = Zr,
            t = Jr;
        if (Jr = Zr = null, Nd(e), t)
            for (e = 0; e < t.length; e++) Nd(t[e])
    }
}

function Jp(e, t) {
    return e(t)
}

function eh() {}
var la = !1;

function th(e, t, n) {
    if (la) return e(t, n);
    la = !0;
    try {
        return Jp(e, t, n)
    } finally {
        la = !1, (Zr !== null || Jr !== null) && (eh(), Zp())
    }
}

function xo(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Rl(n);
    if (r === null) return null;
    n = r[t];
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
            (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
            break e;
        default:
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(F(231, t, typeof n));
    return n
}
var tu = !1;
if (vn) try {
    var Ds = {};
    Object.defineProperty(Ds, "passive", {
        get: function() {
            tu = !0
        }
    }), window.addEventListener("test", Ds, Ds), window.removeEventListener("test", Ds, Ds)
} catch {
    tu = !1
}

function Py(e, t, n, r, s, o, i, l, a) {
    var c = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, c)
    } catch (p) {
        this.onError(p)
    }
}
var ro = !1,
    Hi = null,
    Qi = !1,
    nu = null,
    Ty = {
        onError: function(e) {
            ro = !0, Hi = e
        }
    };

function Ry(e, t, n, r, s, o, i, l, a) {
    ro = !1, Hi = null, Py.apply(Ty, arguments)
}

function _y(e, t, n, r, s, o, i, l, a) {
    if (Ry.apply(this, arguments), ro) {
        if (ro) {
            var c = Hi;
            ro = !1, Hi = null
        } else throw Error(F(198));
        Qi || (Qi = !0, nu = c)
    }
}

function _r(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function nh(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function kd(e) {
    if (_r(e) !== e) throw Error(F(188))
}

function Ay(e) {
    var t = e.alternate;
    if (!t) {
        if (t = _r(e), t === null) throw Error(F(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var s = n.return;
        if (s === null) break;
        var o = s.alternate;
        if (o === null) {
            if (r = s.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (s.child === o.child) {
            for (o = s.child; o;) {
                if (o === n) return kd(s), e;
                if (o === r) return kd(s), t;
                o = o.sibling
            }
            throw Error(F(188))
        }
        if (n.return !== r.return) n = s, r = o;
        else {
            for (var i = !1, l = s.child; l;) {
                if (l === n) {
                    i = !0, n = s, r = o;
                    break
                }
                if (l === r) {
                    i = !0, r = s, n = o;
                    break
                }
                l = l.sibling
            }
            if (!i) {
                for (l = o.child; l;) {
                    if (l === n) {
                        i = !0, n = o, r = s;
                        break
                    }
                    if (l === r) {
                        i = !0, r = o, n = s;
                        break
                    }
                    l = l.sibling
                }
                if (!i) throw Error(F(189))
            }
        }
        if (n.alternate !== r) throw Error(F(190))
    }
    if (n.tag !== 3) throw Error(F(188));
    return n.stateNode.current === n ? e : t
}

function rh(e) {
    return e = Ay(e), e !== null ? sh(e) : null
}

function sh(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = sh(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var oh = vt.unstable_scheduleCallback,
    jd = vt.unstable_cancelCallback,
    Oy = vt.unstable_shouldYield,
    Fy = vt.unstable_requestPaint,
    je = vt.unstable_now,
    My = vt.unstable_getCurrentPriorityLevel,
    lc = vt.unstable_ImmediatePriority,
    ih = vt.unstable_UserBlockingPriority,
    Ki = vt.unstable_NormalPriority,
    Ly = vt.unstable_LowPriority,
    lh = vt.unstable_IdlePriority,
    kl = null,
    tn = null;

function Dy(e) {
    if (tn && typeof tn.onCommitFiberRoot == "function") try {
        tn.onCommitFiberRoot(kl, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var Dt = Math.clz32 ? Math.clz32 : $y,
    Iy = Math.log,
    zy = Math.LN2;

function $y(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Iy(e) / zy | 0) | 0
}
var ii = 64,
    li = 4194304;

function qs(e) {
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
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}

function Gi(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        s = e.suspendedLanes,
        o = e.pingedLanes,
        i = n & 268435455;
    if (i !== 0) {
        var l = i & ~s;
        l !== 0 ? r = qs(l) : (o &= i, o !== 0 && (r = qs(o)))
    } else i = n & ~s, i !== 0 ? r = qs(i) : o !== 0 && (r = qs(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & s) && (s = r & -r, o = t & -t, s >= o || s === 16 && (o & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - Dt(t), s = 1 << n, r |= e[n], t &= ~s;
    return r
}

function Vy(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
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
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}

function Uy(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, o = e.pendingLanes; 0 < o;) {
        var i = 31 - Dt(o),
            l = 1 << i,
            a = s[i];
        a === -1 ? (!(l & n) || l & r) && (s[i] = Vy(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l
    }
}

function ru(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function ah() {
    var e = ii;
    return ii <<= 1, !(ii & 4194240) && (ii = 64), e
}

function aa(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function Bo(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Dt(t), e[t] = n
}

function By(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var s = 31 - Dt(n),
            o = 1 << s;
        t[s] = 0, r[s] = -1, e[s] = -1, n &= ~o
    }
}

function ac(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - Dt(n),
            s = 1 << r;
        s & t | e[r] & t && (e[r] |= t), n &= ~s
    }
}
var ae = 0;

function uh(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var ch, uc, dh, fh, ph, su = !1,
    ai = [],
    Qn = null,
    Kn = null,
    Gn = null,
    wo = new Map,
    bo = new Map,
    Fn = [],
    Wy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function Pd(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            Qn = null;
            break;
        case "dragenter":
        case "dragleave":
            Kn = null;
            break;
        case "mouseover":
        case "mouseout":
            Gn = null;
            break;
        case "pointerover":
        case "pointerout":
            wo.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            bo.delete(t.pointerId)
    }
}

function Is(e, t, n, r, s, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [s]
    }, t !== null && (t = Ho(t), t !== null && uc(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e)
}

function Hy(e, t, n, r, s) {
    switch (t) {
        case "focusin":
            return Qn = Is(Qn, e, t, n, r, s), !0;
        case "dragenter":
            return Kn = Is(Kn, e, t, n, r, s), !0;
        case "mouseover":
            return Gn = Is(Gn, e, t, n, r, s), !0;
        case "pointerover":
            var o = s.pointerId;
            return wo.set(o, Is(wo.get(o) || null, e, t, n, r, s)), !0;
        case "gotpointercapture":
            return o = s.pointerId, bo.set(o, Is(bo.get(o) || null, e, t, n, r, s)), !0
    }
    return !1
}

function hh(e) {
    var t = pr(e.target);
    if (t !== null) {
        var n = _r(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = nh(n), t !== null) {
                    e.blockedOn = t, ph(e.priority, function() {
                        dh(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Ti(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = ou(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            Ja = r, n.target.dispatchEvent(r), Ja = null
        } else return t = Ho(n), t !== null && uc(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function Td(e, t, n) {
    Ti(e) && n.delete(t)
}

function Qy() {
    su = !1, Qn !== null && Ti(Qn) && (Qn = null), Kn !== null && Ti(Kn) && (Kn = null), Gn !== null && Ti(Gn) && (Gn = null), wo.forEach(Td), bo.forEach(Td)
}

function zs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, su || (su = !0, vt.unstable_scheduleCallback(vt.unstable_NormalPriority, Qy)))
}

function So(e) {
    function t(s) {
        return zs(s, e)
    }
    if (0 < ai.length) {
        zs(ai[0], e);
        for (var n = 1; n < ai.length; n++) {
            var r = ai[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Qn !== null && zs(Qn, e), Kn !== null && zs(Kn, e), Gn !== null && zs(Gn, e), wo.forEach(t), bo.forEach(t), n = 0; n < Fn.length; n++) r = Fn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Fn.length && (n = Fn[0], n.blockedOn === null);) hh(n), n.blockedOn === null && Fn.shift()
}
var es = En.ReactCurrentBatchConfig,
    Yi = !0;

function Ky(e, t, n, r) {
    var s = ae,
        o = es.transition;
    es.transition = null;
    try {
        ae = 1, cc(e, t, n, r)
    } finally {
        ae = s, es.transition = o
    }
}

function Gy(e, t, n, r) {
    var s = ae,
        o = es.transition;
    es.transition = null;
    try {
        ae = 4, cc(e, t, n, r)
    } finally {
        ae = s, es.transition = o
    }
}

function cc(e, t, n, r) {
    if (Yi) {
        var s = ou(e, t, n, r);
        if (s === null) ya(e, t, r, qi, n), Pd(e, r);
        else if (Hy(s, e, t, n, r)) r.stopPropagation();
        else if (Pd(e, r), t & 4 && -1 < Wy.indexOf(e)) {
            for (; s !== null;) {
                var o = Ho(s);
                if (o !== null && ch(o), o = ou(e, t, n, r), o === null && ya(e, t, r, qi, n), o === s) break;
                s = o
            }
            s !== null && r.stopPropagation()
        } else ya(e, t, r, null, n)
    }
}
var qi = null;

function ou(e, t, n, r) {
    if (qi = null, e = ic(r), e = pr(e), e !== null)
        if (t = _r(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = nh(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return qi = e, null
}

function mh(e) {
    switch (e) {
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
            return 1;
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
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (My()) {
                case lc:
                    return 1;
                case ih:
                    return 4;
                case Ki:
                case Ly:
                    return 16;
                case lh:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var Un = null,
    dc = null,
    Ri = null;

function gh() {
    if (Ri) return Ri;
    var e, t = dc,
        n = t.length,
        r, s = "value" in Un ? Un.value : Un.textContent,
        o = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++);
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === s[o - r]; r++);
    return Ri = s.slice(e, 1 < r ? 1 - r : void 0)
}

function _i(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function ui() {
    return !0
}

function Rd() {
    return !1
}

function xt(e) {
    function t(n, r, s, o, i) {
        this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
        for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(o) : o[l]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ui : Rd, this.isPropagationStopped = Rd, this
    }
    return be(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ui)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ui)
        },
        persist: function() {},
        isPersistent: ui
    }), t
}
var js = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    fc = xt(js),
    Wo = be({}, js, {
        view: 0,
        detail: 0
    }),
    Yy = xt(Wo),
    ua, ca, $s, jl = be({}, Wo, {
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
        getModifierState: pc,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== $s && ($s && e.type === "mousemove" ? (ua = e.screenX - $s.screenX, ca = e.screenY - $s.screenY) : ca = ua = 0, $s = e), ua)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : ca
        }
    }),
    _d = xt(jl),
    qy = be({}, jl, {
        dataTransfer: 0
    }),
    Xy = xt(qy),
    Zy = be({}, Wo, {
        relatedTarget: 0
    }),
    da = xt(Zy),
    Jy = be({}, js, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    e0 = xt(Jy),
    t0 = be({}, js, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    n0 = xt(t0),
    r0 = be({}, js, {
        data: 0
    }),
    Ad = xt(r0),
    s0 = {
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
        MozPrintableKey: "Unidentified"
    },
    o0 = {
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
        224: "Meta"
    },
    i0 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function l0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = i0[e]) ? !!t[e] : !1
}

function pc() {
    return l0
}
var a0 = be({}, Wo, {
        key: function(e) {
            if (e.key) {
                var t = s0[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = _i(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? o0[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: pc,
        charCode: function(e) {
            return e.type === "keypress" ? _i(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? _i(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    u0 = xt(a0),
    c0 = be({}, jl, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }),
    Od = xt(c0),
    d0 = be({}, Wo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: pc
    }),
    f0 = xt(d0),
    p0 = be({}, js, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    h0 = xt(p0),
    m0 = be({}, jl, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    g0 = xt(m0),
    v0 = [9, 13, 27, 32],
    hc = vn && "CompositionEvent" in window,
    so = null;
vn && "documentMode" in document && (so = document.documentMode);
var y0 = vn && "TextEvent" in window && !so,
    vh = vn && (!hc || so && 8 < so && 11 >= so),
    Fd = " ",
    Md = !1;

function yh(e, t) {
    switch (e) {
        case "keyup":
            return v0.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function xh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var Vr = !1;

function x0(e, t) {
    switch (e) {
        case "compositionend":
            return xh(t);
        case "keypress":
            return t.which !== 32 ? null : (Md = !0, Fd);
        case "textInput":
            return e = t.data, e === Fd && Md ? null : e;
        default:
            return null
    }
}

function w0(e, t) {
    if (Vr) return e === "compositionend" || !hc && yh(e, t) ? (e = gh(), Ri = dc = Un = null, Vr = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return vh && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var b0 = {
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
    week: !0
};

function Ld(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!b0[e.type] : t === "textarea"
}

function wh(e, t, n, r) {
    Xp(r), t = Xi(t, "onChange"), 0 < t.length && (n = new fc("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var oo = null,
    Eo = null;

function S0(e) {
    _h(e, 0)
}

function Pl(e) {
    var t = Wr(e);
    if (Wp(t)) return e
}

function E0(e, t) {
    if (e === "change") return t
}
var bh = !1;
if (vn) {
    var fa;
    if (vn) {
        var pa = "oninput" in document;
        if (!pa) {
            var Dd = document.createElement("div");
            Dd.setAttribute("oninput", "return;"), pa = typeof Dd.oninput == "function"
        }
        fa = pa
    } else fa = !1;
    bh = fa && (!document.documentMode || 9 < document.documentMode)
}

function Id() {
    oo && (oo.detachEvent("onpropertychange", Sh), Eo = oo = null)
}

function Sh(e) {
    if (e.propertyName === "value" && Pl(Eo)) {
        var t = [];
        wh(t, Eo, e, ic(e)), th(S0, t)
    }
}

function C0(e, t, n) {
    e === "focusin" ? (Id(), oo = t, Eo = n, oo.attachEvent("onpropertychange", Sh)) : e === "focusout" && Id()
}

function N0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Pl(Eo)
}

function k0(e, t) {
    if (e === "click") return Pl(t)
}

function j0(e, t) {
    if (e === "input" || e === "change") return Pl(t)
}

function P0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var zt = typeof Object.is == "function" ? Object.is : P0;

function Co(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var s = n[r];
        if (!Va.call(t, s) || !zt(e[s], t[s])) return !1
    }
    return !0
}

function zd(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function $d(e, t) {
    var n = zd(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = zd(n)
    }
}

function Eh(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Eh(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Ch() {
    for (var e = window, t = Wi(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = Wi(e.document)
    }
    return t
}

function mc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function T0(e) {
    var t = Ch(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Eh(n.ownerDocument.documentElement, n)) {
        if (r !== null && mc(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var s = n.textContent.length,
                    o = Math.min(r.start, s);
                r = r.end === void 0 ? o : Math.min(r.end, s), !e.extend && o > r && (s = r, r = o, o = s), s = $d(n, o);
                var i = $d(n, r);
                s && i && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var R0 = vn && "documentMode" in document && 11 >= document.documentMode,
    Ur = null,
    iu = null,
    io = null,
    lu = !1;

function Vd(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    lu || Ur == null || Ur !== Wi(r) || (r = Ur, "selectionStart" in r && mc(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), io && Co(io, r) || (io = r, r = Xi(iu, "onSelect"), 0 < r.length && (t = new fc("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = Ur)))
}

function ci(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var Br = {
        animationend: ci("Animation", "AnimationEnd"),
        animationiteration: ci("Animation", "AnimationIteration"),
        animationstart: ci("Animation", "AnimationStart"),
        transitionend: ci("Transition", "TransitionEnd")
    },
    ha = {},
    Nh = {};
vn && (Nh = document.createElement("div").style, "AnimationEvent" in window || (delete Br.animationend.animation, delete Br.animationiteration.animation, delete Br.animationstart.animation), "TransitionEvent" in window || delete Br.transitionend.transition);

function Tl(e) {
    if (ha[e]) return ha[e];
    if (!Br[e]) return e;
    var t = Br[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Nh) return ha[e] = t[n];
    return e
}
var kh = Tl("animationend"),
    jh = Tl("animationiteration"),
    Ph = Tl("animationstart"),
    Th = Tl("transitionend"),
    Rh = new Map,
    Ud = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function lr(e, t) {
    Rh.set(e, t), Rr(t, [e])
}
for (var ma = 0; ma < Ud.length; ma++) {
    var ga = Ud[ma],
        _0 = ga.toLowerCase(),
        A0 = ga[0].toUpperCase() + ga.slice(1);
    lr(_0, "on" + A0)
}
lr(kh, "onAnimationEnd");
lr(jh, "onAnimationIteration");
lr(Ph, "onAnimationStart");
lr("dblclick", "onDoubleClick");
lr("focusin", "onFocus");
lr("focusout", "onBlur");
lr(Th, "onTransitionEnd");
gs("onMouseEnter", ["mouseout", "mouseover"]);
gs("onMouseLeave", ["mouseout", "mouseover"]);
gs("onPointerEnter", ["pointerout", "pointerover"]);
gs("onPointerLeave", ["pointerout", "pointerover"]);
Rr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Rr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Rr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Rr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Rr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Rr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Xs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    O0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xs));

function Bd(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, _y(r, t, void 0, e), e.currentTarget = null
}

function _h(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            s = r.event;
        r = r.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var i = r.length - 1; 0 <= i; i--) {
                    var l = r[i],
                        a = l.instance,
                        c = l.currentTarget;
                    if (l = l.listener, a !== o && s.isPropagationStopped()) break e;
                    Bd(s, l, c), o = a
                } else
                    for (i = 0; i < r.length; i++) {
                        if (l = r[i], a = l.instance, c = l.currentTarget, l = l.listener, a !== o && s.isPropagationStopped()) break e;
                        Bd(s, l, c), o = a
                    }
        }
    }
    if (Qi) throw e = nu, Qi = !1, nu = null, e
}

function ge(e, t) {
    var n = t[fu];
    n === void 0 && (n = t[fu] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Ah(t, e, 2, !1), n.add(r))
}

function va(e, t, n) {
    var r = 0;
    t && (r |= 4), Ah(n, e, r, t)
}
var di = "_reactListening" + Math.random().toString(36).slice(2);

function No(e) {
    if (!e[di]) {
        e[di] = !0, zp.forEach(function(n) {
            n !== "selectionchange" && (O0.has(n) || va(n, !1, e), va(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[di] || (t[di] = !0, va("selectionchange", !1, t))
    }
}

function Ah(e, t, n, r) {
    switch (mh(t)) {
        case 1:
            var s = Ky;
            break;
        case 4:
            s = Gy;
            break;
        default:
            s = cc
    }
    n = s.bind(null, t, n, e), s = void 0, !tu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}

function ya(e, t, n, r, s) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var i = r.tag;
        if (i === 3 || i === 4) {
            var l = r.stateNode.containerInfo;
            if (l === s || l.nodeType === 8 && l.parentNode === s) break;
            if (i === 4)
                for (i = r.return; i !== null;) {
                    var a = i.tag;
                    if ((a === 3 || a === 4) && (a = i.stateNode.containerInfo, a === s || a.nodeType === 8 && a.parentNode === s)) return;
                    i = i.return
                }
            for (; l !== null;) {
                if (i = pr(l), i === null) return;
                if (a = i.tag, a === 5 || a === 6) {
                    r = o = i;
                    continue e
                }
                l = l.parentNode
            }
        }
        r = r.return
    }
    th(function() {
        var c = o,
            p = ic(n),
            f = [];
        e: {
            var d = Rh.get(e);
            if (d !== void 0) {
                var y = fc,
                    w = e;
                switch (e) {
                    case "keypress":
                        if (_i(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        y = u0;
                        break;
                    case "focusin":
                        w = "focus", y = da;
                        break;
                    case "focusout":
                        w = "blur", y = da;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        y = da;
                        break;
                    case "click":
                        if (n.button === 2) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        y = _d;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        y = Xy;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        y = f0;
                        break;
                    case kh:
                    case jh:
                    case Ph:
                        y = e0;
                        break;
                    case Th:
                        y = h0;
                        break;
                    case "scroll":
                        y = Yy;
                        break;
                    case "wheel":
                        y = g0;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        y = n0;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        y = Od
                }
                var v = (t & 4) !== 0,
                    b = !v && e === "scroll",
                    m = v ? d !== null ? d + "Capture" : null : d;
                v = [];
                for (var h = c, g; h !== null;) {
                    g = h;
                    var E = g.stateNode;
                    if (g.tag === 5 && E !== null && (g = E, m !== null && (E = xo(h, m), E != null && v.push(ko(h, E, g)))), b) break;
                    h = h.return
                }
                0 < v.length && (d = new y(d, w, null, n, p), f.push({
                    event: d,
                    listeners: v
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (d = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", d && n !== Ja && (w = n.relatedTarget || n.fromElement) && (pr(w) || w[yn])) break e;
                if ((y || d) && (d = p.window === p ? p : (d = p.ownerDocument) ? d.defaultView || d.parentWindow : window, y ? (w = n.relatedTarget || n.toElement, y = c, w = w ? pr(w) : null, w !== null && (b = _r(w), w !== b || w.tag !== 5 && w.tag !== 6) && (w = null)) : (y = null, w = c), y !== w)) {
                    if (v = _d, E = "onMouseLeave", m = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (v = Od, E = "onPointerLeave", m = "onPointerEnter", h = "pointer"), b = y == null ? d : Wr(y), g = w == null ? d : Wr(w), d = new v(E, h + "leave", y, n, p), d.target = b, d.relatedTarget = g, E = null, pr(p) === c && (v = new v(m, h + "enter", w, n, p), v.target = g, v.relatedTarget = b, E = v), b = E, y && w) t: {
                        for (v = y, m = w, h = 0, g = v; g; g = Lr(g)) h++;
                        for (g = 0, E = m; E; E = Lr(E)) g++;
                        for (; 0 < h - g;) v = Lr(v),
                        h--;
                        for (; 0 < g - h;) m = Lr(m),
                        g--;
                        for (; h--;) {
                            if (v === m || m !== null && v === m.alternate) break t;
                            v = Lr(v), m = Lr(m)
                        }
                        v = null
                    }
                    else v = null;
                    y !== null && Wd(f, d, y, v, !1), w !== null && b !== null && Wd(f, b, w, v, !0)
                }
            }
            e: {
                if (d = c ? Wr(c) : window, y = d.nodeName && d.nodeName.toLowerCase(), y === "select" || y === "input" && d.type === "file") var C = E0;
                else if (Ld(d))
                    if (bh) C = j0;
                    else {
                        C = N0;
                        var j = C0
                    }
                else(y = d.nodeName) && y.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (C = k0);
                if (C && (C = C(e, c))) {
                    wh(f, C, n, p);
                    break e
                }
                j && j(e, d, c),
                e === "focusout" && (j = d._wrapperState) && j.controlled && d.type === "number" && Ga(d, "number", d.value)
            }
            switch (j = c ? Wr(c) : window, e) {
                case "focusin":
                    (Ld(j) || j.contentEditable === "true") && (Ur = j, iu = c, io = null);
                    break;
                case "focusout":
                    io = iu = Ur = null;
                    break;
                case "mousedown":
                    lu = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    lu = !1, Vd(f, n, p);
                    break;
                case "selectionchange":
                    if (R0) break;
                case "keydown":
                case "keyup":
                    Vd(f, n, p)
            }
            var T;
            if (hc) e: {
                switch (e) {
                    case "compositionstart":
                        var R = "onCompositionStart";
                        break e;
                    case "compositionend":
                        R = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        R = "onCompositionUpdate";
                        break e
                }
                R = void 0
            }
            else Vr ? yh(e, n) && (R = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (R = "onCompositionStart");R && (vh && n.locale !== "ko" && (Vr || R !== "onCompositionStart" ? R === "onCompositionEnd" && Vr && (T = gh()) : (Un = p, dc = "value" in Un ? Un.value : Un.textContent, Vr = !0)), j = Xi(c, R), 0 < j.length && (R = new Ad(R, e, null, n, p), f.push({
                event: R,
                listeners: j
            }), T ? R.data = T : (T = xh(n), T !== null && (R.data = T)))),
            (T = y0 ? x0(e, n) : w0(e, n)) && (c = Xi(c, "onBeforeInput"), 0 < c.length && (p = new Ad("onBeforeInput", "beforeinput", null, n, p), f.push({
                event: p,
                listeners: c
            }), p.data = T))
        }
        _h(f, t)
    })
}

function ko(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function Xi(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var s = e,
            o = s.stateNode;
        s.tag === 5 && o !== null && (s = o, o = xo(e, n), o != null && r.unshift(ko(e, o, s)), o = xo(e, t), o != null && r.push(ko(e, o, s))), e = e.return
    }
    return r
}

function Lr(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function Wd(e, t, n, r, s) {
    for (var o = t._reactName, i = []; n !== null && n !== r;) {
        var l = n,
            a = l.alternate,
            c = l.stateNode;
        if (a !== null && a === r) break;
        l.tag === 5 && c !== null && (l = c, s ? (a = xo(n, o), a != null && i.unshift(ko(n, a, l))) : s || (a = xo(n, o), a != null && i.push(ko(n, a, l)))), n = n.return
    }
    i.length !== 0 && e.push({
        event: t,
        listeners: i
    })
}
var F0 = /\r\n?/g,
    M0 = /\u0000|\uFFFD/g;

function Hd(e) {
    return (typeof e == "string" ? e : "" + e).replace(F0, `
`).replace(M0, "")
}

function fi(e, t, n) {
    if (t = Hd(t), Hd(e) !== t && n) throw Error(F(425))
}

function Zi() {}
var au = null,
    uu = null;

function cu(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var du = typeof setTimeout == "function" ? setTimeout : void 0,
    L0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Qd = typeof Promise == "function" ? Promise : void 0,
    D0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qd < "u" ? function(e) {
        return Qd.resolve(null).then(e).catch(I0)
    } : du;

function I0(e) {
    setTimeout(function() {
        throw e
    })
}

function xa(e, t) {
    var n = t,
        r = 0;
    do {
        var s = n.nextSibling;
        if (e.removeChild(n), s && s.nodeType === 8)
            if (n = s.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(s), So(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    So(t)
}

function Yn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function Kd(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Ps = Math.random().toString(36).slice(2),
    Jt = "__reactFiber$" + Ps,
    jo = "__reactProps$" + Ps,
    yn = "__reactContainer$" + Ps,
    fu = "__reactEvents$" + Ps,
    z0 = "__reactListeners$" + Ps,
    $0 = "__reactHandles$" + Ps;

function pr(e) {
    var t = e[Jt];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[yn] || n[Jt]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = Kd(e); e !== null;) {
                    if (n = e[Jt]) return n;
                    e = Kd(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function Ho(e) {
    return e = e[Jt] || e[yn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function Wr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(F(33))
}

function Rl(e) {
    return e[jo] || null
}
var pu = [],
    Hr = -1;

function ar(e) {
    return {
        current: e
    }
}

function ve(e) {
    0 > Hr || (e.current = pu[Hr], pu[Hr] = null, Hr--)
}

function fe(e, t) {
    Hr++, pu[Hr] = e.current, e.current = t
}
var nr = {},
    Qe = ar(nr),
    lt = ar(!1),
    Er = nr;

function vs(e, t) {
    var n = e.type.contextTypes;
    if (!n) return nr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {},
        o;
    for (o in n) s[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s
}

function at(e) {
    return e = e.childContextTypes, e != null
}

function Ji() {
    ve(lt), ve(Qe)
}

function Gd(e, t, n) {
    if (Qe.current !== nr) throw Error(F(168));
    fe(Qe, t), fe(lt, n)
}

function Oh(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t)) throw Error(F(108, Cy(e) || "Unknown", s));
    return be({}, n, r)
}

function el(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || nr, Er = Qe.current, fe(Qe, e), fe(lt, lt.current), !0
}

function Yd(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(F(169));
    n ? (e = Oh(e, t, Er), r.__reactInternalMemoizedMergedChildContext = e, ve(lt), ve(Qe), fe(Qe, e)) : ve(lt), fe(lt, n)
}
var fn = null,
    _l = !1,
    wa = !1;

function Fh(e) {
    fn === null ? fn = [e] : fn.push(e)
}

function V0(e) {
    _l = !0, Fh(e)
}

function ur() {
    if (!wa && fn !== null) {
        wa = !0;
        var e = 0,
            t = ae;
        try {
            var n = fn;
            for (ae = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            fn = null, _l = !1
        } catch (s) {
            throw fn !== null && (fn = fn.slice(e + 1)), oh(lc, ur), s
        } finally {
            ae = t, wa = !1
        }
    }
    return null
}
var Qr = [],
    Kr = 0,
    tl = null,
    nl = 0,
    Et = [],
    Ct = 0,
    Cr = null,
    pn = 1,
    hn = "";

function dr(e, t) {
    Qr[Kr++] = nl, Qr[Kr++] = tl, tl = e, nl = t
}

function Mh(e, t, n) {
    Et[Ct++] = pn, Et[Ct++] = hn, Et[Ct++] = Cr, Cr = e;
    var r = pn;
    e = hn;
    var s = 32 - Dt(r) - 1;
    r &= ~(1 << s), n += 1;
    var o = 32 - Dt(t) + s;
    if (30 < o) {
        var i = s - s % 5;
        o = (r & (1 << i) - 1).toString(32), r >>= i, s -= i, pn = 1 << 32 - Dt(t) + s | n << s | r, hn = o + e
    } else pn = 1 << o | n << s | r, hn = e
}

function gc(e) {
    e.return !== null && (dr(e, 1), Mh(e, 1, 0))
}

function vc(e) {
    for (; e === tl;) tl = Qr[--Kr], Qr[Kr] = null, nl = Qr[--Kr], Qr[Kr] = null;
    for (; e === Cr;) Cr = Et[--Ct], Et[Ct] = null, hn = Et[--Ct], Et[Ct] = null, pn = Et[--Ct], Et[Ct] = null
}
var mt = null,
    ht = null,
    ye = !1,
    Mt = null;

function Lh(e, t) {
    var n = Nt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function qd(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, mt = e, ht = Yn(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, mt = e, ht = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Cr !== null ? {
                id: pn,
                overflow: hn
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = Nt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, mt = e, ht = null, !0) : !1;
        default:
            return !1
    }
}

function hu(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function mu(e) {
    if (ye) {
        var t = ht;
        if (t) {
            var n = t;
            if (!qd(e, t)) {
                if (hu(e)) throw Error(F(418));
                t = Yn(n.nextSibling);
                var r = mt;
                t && qd(e, t) ? Lh(r, n) : (e.flags = e.flags & -4097 | 2, ye = !1, mt = e)
            }
        } else {
            if (hu(e)) throw Error(F(418));
            e.flags = e.flags & -4097 | 2, ye = !1, mt = e
        }
    }
}

function Xd(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    mt = e
}

function pi(e) {
    if (e !== mt) return !1;
    if (!ye) return Xd(e), ye = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !cu(e.type, e.memoizedProps)), t && (t = ht)) {
        if (hu(e)) throw Dh(), Error(F(418));
        for (; t;) Lh(e, t), t = Yn(t.nextSibling)
    }
    if (Xd(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(F(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            ht = Yn(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            ht = null
        }
    } else ht = mt ? Yn(e.stateNode.nextSibling) : null;
    return !0
}

function Dh() {
    for (var e = ht; e;) e = Yn(e.nextSibling)
}

function ys() {
    ht = mt = null, ye = !1
}

function yc(e) {
    Mt === null ? Mt = [e] : Mt.push(e)
}
var U0 = En.ReactCurrentBatchConfig;

function Vs(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(F(309));
                var r = n.stateNode
            }
            if (!r) throw Error(F(147, e));
            var s = r,
                o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
                var l = s.refs;
                i === null ? delete l[o] : l[o] = i
            }, t._stringRef = o, t)
        }
        if (typeof e != "string") throw Error(F(284));
        if (!n._owner) throw Error(F(290, e))
    }
    return e
}

function hi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(F(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function Zd(e) {
    var t = e._init;
    return t(e._payload)
}

function Ih(e) {
    function t(m, h) {
        if (e) {
            var g = m.deletions;
            g === null ? (m.deletions = [h], m.flags |= 16) : g.push(h)
        }
    }

    function n(m, h) {
        if (!e) return null;
        for (; h !== null;) t(m, h), h = h.sibling;
        return null
    }

    function r(m, h) {
        for (m = new Map; h !== null;) h.key !== null ? m.set(h.key, h) : m.set(h.index, h), h = h.sibling;
        return m
    }

    function s(m, h) {
        return m = Jn(m, h), m.index = 0, m.sibling = null, m
    }

    function o(m, h, g) {
        return m.index = g, e ? (g = m.alternate, g !== null ? (g = g.index, g < h ? (m.flags |= 2, h) : g) : (m.flags |= 2, h)) : (m.flags |= 1048576, h)
    }

    function i(m) {
        return e && m.alternate === null && (m.flags |= 2), m
    }

    function l(m, h, g, E) {
        return h === null || h.tag !== 6 ? (h = ja(g, m.mode, E), h.return = m, h) : (h = s(h, g), h.return = m, h)
    }

    function a(m, h, g, E) {
        var C = g.type;
        return C === $r ? p(m, h, g.props.children, E, g.key) : h !== null && (h.elementType === C || typeof C == "object" && C !== null && C.$$typeof === An && Zd(C) === h.type) ? (E = s(h, g.props), E.ref = Vs(m, h, g), E.return = m, E) : (E = Ii(g.type, g.key, g.props, null, m.mode, E), E.ref = Vs(m, h, g), E.return = m, E)
    }

    function c(m, h, g, E) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== g.containerInfo || h.stateNode.implementation !== g.implementation ? (h = Pa(g, m.mode, E), h.return = m, h) : (h = s(h, g.children || []), h.return = m, h)
    }

    function p(m, h, g, E, C) {
        return h === null || h.tag !== 7 ? (h = Sr(g, m.mode, E, C), h.return = m, h) : (h = s(h, g), h.return = m, h)
    }

    function f(m, h, g) {
        if (typeof h == "string" && h !== "" || typeof h == "number") return h = ja("" + h, m.mode, g), h.return = m, h;
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
                case ri:
                    return g = Ii(h.type, h.key, h.props, null, m.mode, g), g.ref = Vs(m, null, h), g.return = m, g;
                case zr:
                    return h = Pa(h, m.mode, g), h.return = m, h;
                case An:
                    var E = h._init;
                    return f(m, E(h._payload), g)
            }
            if (Ys(h) || Ls(h)) return h = Sr(h, m.mode, g, null), h.return = m, h;
            hi(m, h)
        }
        return null
    }

    function d(m, h, g, E) {
        var C = h !== null ? h.key : null;
        if (typeof g == "string" && g !== "" || typeof g == "number") return C !== null ? null : l(m, h, "" + g, E);
        if (typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
                case ri:
                    return g.key === C ? a(m, h, g, E) : null;
                case zr:
                    return g.key === C ? c(m, h, g, E) : null;
                case An:
                    return C = g._init, d(m, h, C(g._payload), E)
            }
            if (Ys(g) || Ls(g)) return C !== null ? null : p(m, h, g, E, null);
            hi(m, g)
        }
        return null
    }

    function y(m, h, g, E, C) {
        if (typeof E == "string" && E !== "" || typeof E == "number") return m = m.get(g) || null, l(h, m, "" + E, C);
        if (typeof E == "object" && E !== null) {
            switch (E.$$typeof) {
                case ri:
                    return m = m.get(E.key === null ? g : E.key) || null, a(h, m, E, C);
                case zr:
                    return m = m.get(E.key === null ? g : E.key) || null, c(h, m, E, C);
                case An:
                    var j = E._init;
                    return y(m, h, g, j(E._payload), C)
            }
            if (Ys(E) || Ls(E)) return m = m.get(g) || null, p(h, m, E, C, null);
            hi(h, E)
        }
        return null
    }

    function w(m, h, g, E) {
        for (var C = null, j = null, T = h, R = h = 0, B = null; T !== null && R < g.length; R++) {
            T.index > R ? (B = T, T = null) : B = T.sibling;
            var I = d(m, T, g[R], E);
            if (I === null) {
                T === null && (T = B);
                break
            }
            e && T && I.alternate === null && t(m, T), h = o(I, h, R), j === null ? C = I : j.sibling = I, j = I, T = B
        }
        if (R === g.length) return n(m, T), ye && dr(m, R), C;
        if (T === null) {
            for (; R < g.length; R++) T = f(m, g[R], E), T !== null && (h = o(T, h, R), j === null ? C = T : j.sibling = T, j = T);
            return ye && dr(m, R), C
        }
        for (T = r(m, T); R < g.length; R++) B = y(T, m, R, g[R], E), B !== null && (e && B.alternate !== null && T.delete(B.key === null ? R : B.key), h = o(B, h, R), j === null ? C = B : j.sibling = B, j = B);
        return e && T.forEach(function(X) {
            return t(m, X)
        }), ye && dr(m, R), C
    }

    function v(m, h, g, E) {
        var C = Ls(g);
        if (typeof C != "function") throw Error(F(150));
        if (g = C.call(g), g == null) throw Error(F(151));
        for (var j = C = null, T = h, R = h = 0, B = null, I = g.next(); T !== null && !I.done; R++, I = g.next()) {
            T.index > R ? (B = T, T = null) : B = T.sibling;
            var X = d(m, T, I.value, E);
            if (X === null) {
                T === null && (T = B);
                break
            }
            e && T && X.alternate === null && t(m, T), h = o(X, h, R), j === null ? C = X : j.sibling = X, j = X, T = B
        }
        if (I.done) return n(m, T), ye && dr(m, R), C;
        if (T === null) {
            for (; !I.done; R++, I = g.next()) I = f(m, I.value, E), I !== null && (h = o(I, h, R), j === null ? C = I : j.sibling = I, j = I);
            return ye && dr(m, R), C
        }
        for (T = r(m, T); !I.done; R++, I = g.next()) I = y(T, m, R, I.value, E), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? R : I.key), h = o(I, h, R), j === null ? C = I : j.sibling = I, j = I);
        return e && T.forEach(function(O) {
            return t(m, O)
        }), ye && dr(m, R), C
    }

    function b(m, h, g, E) {
        if (typeof g == "object" && g !== null && g.type === $r && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
                case ri:
                    e: {
                        for (var C = g.key, j = h; j !== null;) {
                            if (j.key === C) {
                                if (C = g.type, C === $r) {
                                    if (j.tag === 7) {
                                        n(m, j.sibling), h = s(j, g.props.children), h.return = m, m = h;
                                        break e
                                    }
                                } else if (j.elementType === C || typeof C == "object" && C !== null && C.$$typeof === An && Zd(C) === j.type) {
                                    n(m, j.sibling), h = s(j, g.props), h.ref = Vs(m, j, g), h.return = m, m = h;
                                    break e
                                }
                                n(m, j);
                                break
                            } else t(m, j);
                            j = j.sibling
                        }
                        g.type === $r ? (h = Sr(g.props.children, m.mode, E, g.key), h.return = m, m = h) : (E = Ii(g.type, g.key, g.props, null, m.mode, E), E.ref = Vs(m, h, g), E.return = m, m = E)
                    }
                    return i(m);
                case zr:
                    e: {
                        for (j = g.key; h !== null;) {
                            if (h.key === j)
                                if (h.tag === 4 && h.stateNode.containerInfo === g.containerInfo && h.stateNode.implementation === g.implementation) {
                                    n(m, h.sibling), h = s(h, g.children || []), h.return = m, m = h;
                                    break e
                                } else {
                                    n(m, h);
                                    break
                                }
                            else t(m, h);
                            h = h.sibling
                        }
                        h = Pa(g, m.mode, E),
                        h.return = m,
                        m = h
                    }
                    return i(m);
                case An:
                    return j = g._init, b(m, h, j(g._payload), E)
            }
            if (Ys(g)) return w(m, h, g, E);
            if (Ls(g)) return v(m, h, g, E);
            hi(m, g)
        }
        return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g, h !== null && h.tag === 6 ? (n(m, h.sibling), h = s(h, g), h.return = m, m = h) : (n(m, h), h = ja(g, m.mode, E), h.return = m, m = h), i(m)) : n(m, h)
    }
    return b
}
var xs = Ih(!0),
    zh = Ih(!1),
    rl = ar(null),
    sl = null,
    Gr = null,
    xc = null;

function wc() {
    xc = Gr = sl = null
}

function bc(e) {
    var t = rl.current;
    ve(rl), e._currentValue = t
}

function gu(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function ts(e, t) {
    sl = e, xc = Gr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (it = !0), e.firstContext = null)
}

function jt(e) {
    var t = e._currentValue;
    if (xc !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, Gr === null) {
            if (sl === null) throw Error(F(308));
            Gr = e, sl.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else Gr = Gr.next = e;
    return t
}
var hr = null;

function Sc(e) {
    hr === null ? hr = [e] : hr.push(e)
}

function $h(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, Sc(t)) : (n.next = s.next, s.next = n), t.interleaved = n, xn(e, r)
}

function xn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var On = !1;

function Ec(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function Vh(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function gn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function qn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, ie & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, xn(e, n)
    }
    return s = r.interleaved, s === null ? (t.next = t, Sc(r)) : (t.next = s.next, s.next = t), r.interleaved = t, xn(e, n)
}

function Ai(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, ac(e, n)
    }
}

function Jd(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var s = null,
            o = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var i = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                o === null ? s = o = i : o = o.next = i, n = n.next
            } while (n !== null);
            o === null ? s = o = t : o = o.next = t
        } else s = o = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: o,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function ol(e, t, n, r) {
    var s = e.updateQueue;
    On = !1;
    var o = s.firstBaseUpdate,
        i = s.lastBaseUpdate,
        l = s.shared.pending;
    if (l !== null) {
        s.shared.pending = null;
        var a = l,
            c = a.next;
        a.next = null, i === null ? o = c : i.next = c, i = a;
        var p = e.alternate;
        p !== null && (p = p.updateQueue, l = p.lastBaseUpdate, l !== i && (l === null ? p.firstBaseUpdate = c : l.next = c, p.lastBaseUpdate = a))
    }
    if (o !== null) {
        var f = s.baseState;
        i = 0, p = c = a = null, l = o;
        do {
            var d = l.lane,
                y = l.eventTime;
            if ((r & d) === d) {
                p !== null && (p = p.next = {
                    eventTime: y,
                    lane: 0,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                });
                e: {
                    var w = e,
                        v = l;
                    switch (d = t, y = n, v.tag) {
                        case 1:
                            if (w = v.payload, typeof w == "function") {
                                f = w.call(y, f, d);
                                break e
                            }
                            f = w;
                            break e;
                        case 3:
                            w.flags = w.flags & -65537 | 128;
                        case 0:
                            if (w = v.payload, d = typeof w == "function" ? w.call(y, f, d) : w, d == null) break e;
                            f = be({}, f, d);
                            break e;
                        case 2:
                            On = !0
                    }
                }
                l.callback !== null && l.lane !== 0 && (e.flags |= 64, d = s.effects, d === null ? s.effects = [l] : d.push(l))
            } else y = {
                eventTime: y,
                lane: d,
                tag: l.tag,
                payload: l.payload,
                callback: l.callback,
                next: null
            }, p === null ? (c = p = y, a = f) : p = p.next = y, i |= d;
            if (l = l.next, l === null) {
                if (l = s.shared.pending, l === null) break;
                d = l, l = d.next, d.next = null, s.lastBaseUpdate = d, s.shared.pending = null
            }
        } while (!0);
        if (p === null && (a = f), s.baseState = a, s.firstBaseUpdate = c, s.lastBaseUpdate = p, t = s.shared.interleaved, t !== null) {
            s = t;
            do i |= s.lane, s = s.next; while (s !== t)
        } else o === null && (s.shared.lanes = 0);
        kr |= i, e.lanes = i, e.memoizedState = f
    }
}

function ef(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                s = r.callback;
            if (s !== null) {
                if (r.callback = null, r = n, typeof s != "function") throw Error(F(191, s));
                s.call(r)
            }
        }
}
var Qo = {},
    nn = ar(Qo),
    Po = ar(Qo),
    To = ar(Qo);

function mr(e) {
    if (e === Qo) throw Error(F(174));
    return e
}

function Cc(e, t) {
    switch (fe(To, t), fe(Po, e), fe(nn, Qo), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : qa(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = qa(t, e)
    }
    ve(nn), fe(nn, t)
}

function ws() {
    ve(nn), ve(Po), ve(To)
}

function Uh(e) {
    mr(To.current);
    var t = mr(nn.current),
        n = qa(t, e.type);
    t !== n && (fe(Po, e), fe(nn, n))
}

function Nc(e) {
    Po.current === e && (ve(nn), ve(Po))
}
var xe = ar(0);

function il(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var ba = [];

function kc() {
    for (var e = 0; e < ba.length; e++) ba[e]._workInProgressVersionPrimary = null;
    ba.length = 0
}
var Oi = En.ReactCurrentDispatcher,
    Sa = En.ReactCurrentBatchConfig,
    Nr = 0,
    we = null,
    Oe = null,
    Le = null,
    ll = !1,
    lo = !1,
    Ro = 0,
    B0 = 0;

function Ue() {
    throw Error(F(321))
}

function jc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!zt(e[n], t[n])) return !1;
    return !0
}

function Pc(e, t, n, r, s, o) {
    if (Nr = o, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Oi.current = e === null || e.memoizedState === null ? K0 : G0, e = n(r, s), lo) {
        o = 0;
        do {
            if (lo = !1, Ro = 0, 25 <= o) throw Error(F(301));
            o += 1, Le = Oe = null, t.updateQueue = null, Oi.current = Y0, e = n(r, s)
        } while (lo)
    }
    if (Oi.current = al, t = Oe !== null && Oe.next !== null, Nr = 0, Le = Oe = we = null, ll = !1, t) throw Error(F(300));
    return e
}

function Tc() {
    var e = Ro !== 0;
    return Ro = 0, e
}

function Yt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Le === null ? we.memoizedState = Le = e : Le = Le.next = e, Le
}

function Pt() {
    if (Oe === null) {
        var e = we.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = Oe.next;
    var t = Le === null ? we.memoizedState : Le.next;
    if (t !== null) Le = t, Oe = e;
    else {
        if (e === null) throw Error(F(310));
        Oe = e, e = {
            memoizedState: Oe.memoizedState,
            baseState: Oe.baseState,
            baseQueue: Oe.baseQueue,
            queue: Oe.queue,
            next: null
        }, Le === null ? we.memoizedState = Le = e : Le = Le.next = e
    }
    return Le
}

function _o(e, t) {
    return typeof t == "function" ? t(e) : t
}

function Ea(e) {
    var t = Pt(),
        n = t.queue;
    if (n === null) throw Error(F(311));
    n.lastRenderedReducer = e;
    var r = Oe,
        s = r.baseQueue,
        o = n.pending;
    if (o !== null) {
        if (s !== null) {
            var i = s.next;
            s.next = o.next, o.next = i
        }
        r.baseQueue = s = o, n.pending = null
    }
    if (s !== null) {
        o = s.next, r = r.baseState;
        var l = i = null,
            a = null,
            c = o;
        do {
            var p = c.lane;
            if ((Nr & p) === p) a !== null && (a = a.next = {
                lane: 0,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
            }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
            else {
                var f = {
                    lane: p,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                };
                a === null ? (l = a = f, i = r) : a = a.next = f, we.lanes |= p, kr |= p
            }
            c = c.next
        } while (c !== null && c !== o);
        a === null ? i = r : a.next = l, zt(r, t.memoizedState) || (it = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = a, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        s = e;
        do o = s.lane, we.lanes |= o, kr |= o, s = s.next; while (s !== e)
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function Ca(e) {
    var t = Pt(),
        n = t.queue;
    if (n === null) throw Error(F(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        s = n.pending,
        o = t.memoizedState;
    if (s !== null) {
        n.pending = null;
        var i = s = s.next;
        do o = e(o, i.action), i = i.next; while (i !== s);
        zt(o, t.memoizedState) || (it = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o
    }
    return [o, r]
}

function Bh() {}

function Wh(e, t) {
    var n = we,
        r = Pt(),
        s = t(),
        o = !zt(r.memoizedState, s);
    if (o && (r.memoizedState = s, it = !0), r = r.queue, Rc(Kh.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Le !== null && Le.memoizedState.tag & 1) {
        if (n.flags |= 2048, Ao(9, Qh.bind(null, n, r, s, t), void 0, null), De === null) throw Error(F(349));
        Nr & 30 || Hh(n, t, s)
    }
    return s
}

function Hh(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = we.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, we.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function Qh(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Gh(t) && Yh(e)
}

function Kh(e, t, n) {
    return n(function() {
        Gh(t) && Yh(e)
    })
}

function Gh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !zt(e, n)
    } catch {
        return !0
    }
}

function Yh(e) {
    var t = xn(e, 1);
    t !== null && It(t, e, 1, -1)
}

function tf(e) {
    var t = Yt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _o,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = Q0.bind(null, we, e), [t.memoizedState, e]
}

function Ao(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = we.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, we.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function qh() {
    return Pt().memoizedState
}

function Fi(e, t, n, r) {
    var s = Yt();
    we.flags |= e, s.memoizedState = Ao(1 | t, n, void 0, r === void 0 ? null : r)
}

function Al(e, t, n, r) {
    var s = Pt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Oe !== null) {
        var i = Oe.memoizedState;
        if (o = i.destroy, r !== null && jc(r, i.deps)) {
            s.memoizedState = Ao(t, n, o, r);
            return
        }
    }
    we.flags |= e, s.memoizedState = Ao(1 | t, n, o, r)
}

function nf(e, t) {
    return Fi(8390656, 8, e, t)
}

function Rc(e, t) {
    return Al(2048, 8, e, t)
}

function Xh(e, t) {
    return Al(4, 2, e, t)
}

function Zh(e, t) {
    return Al(4, 4, e, t)
}

function Jh(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function em(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Al(4, 4, Jh.bind(null, t, e), n)
}

function _c() {}

function tm(e, t) {
    var n = Pt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jc(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function nm(e, t) {
    var n = Pt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jc(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function rm(e, t, n) {
    return Nr & 21 ? (zt(n, t) || (n = ah(), we.lanes |= n, kr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = n)
}

function W0(e, t) {
    var n = ae;
    ae = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Sa.transition;
    Sa.transition = {};
    try {
        e(!1), t()
    } finally {
        ae = n, Sa.transition = r
    }
}

function sm() {
    return Pt().memoizedState
}

function H0(e, t, n) {
    var r = Zn(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, om(e)) im(t, n);
    else if (n = $h(e, t, n, r), n !== null) {
        var s = Ze();
        It(n, e, r, s), lm(n, t, r)
    }
}

function Q0(e, t, n) {
    var r = Zn(e),
        s = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (om(e)) im(t, s);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
            var i = t.lastRenderedState,
                l = o(i, n);
            if (s.hasEagerState = !0, s.eagerState = l, zt(l, i)) {
                var a = t.interleaved;
                a === null ? (s.next = s, Sc(t)) : (s.next = a.next, a.next = s), t.interleaved = s;
                return
            }
        } catch {} finally {}
        n = $h(e, t, s, r), n !== null && (s = Ze(), It(n, e, r, s), lm(n, t, r))
    }
}

function om(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we
}

function im(e, t) {
    lo = ll = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function lm(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, ac(e, n)
    }
}
var al = {
        readContext: jt,
        useCallback: Ue,
        useContext: Ue,
        useEffect: Ue,
        useImperativeHandle: Ue,
        useInsertionEffect: Ue,
        useLayoutEffect: Ue,
        useMemo: Ue,
        useReducer: Ue,
        useRef: Ue,
        useState: Ue,
        useDebugValue: Ue,
        useDeferredValue: Ue,
        useTransition: Ue,
        useMutableSource: Ue,
        useSyncExternalStore: Ue,
        useId: Ue,
        unstable_isNewReconciler: !1
    },
    K0 = {
        readContext: jt,
        useCallback: function(e, t) {
            return Yt().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: jt,
        useEffect: nf,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, Fi(4194308, 4, Jh.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Fi(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Fi(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = Yt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = Yt();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = H0.bind(null, we, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = Yt();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: tf,
        useDebugValue: _c,
        useDeferredValue: function(e) {
            return Yt().memoizedState = e
        },
        useTransition: function() {
            var e = tf(!1),
                t = e[0];
            return e = W0.bind(null, e[1]), Yt().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = we,
                s = Yt();
            if (ye) {
                if (n === void 0) throw Error(F(407));
                n = n()
            } else {
                if (n = t(), De === null) throw Error(F(349));
                Nr & 30 || Hh(r, t, n)
            }
            s.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: t
            };
            return s.queue = o, nf(Kh.bind(null, r, o, e), [e]), r.flags |= 2048, Ao(9, Qh.bind(null, r, o, n, t), void 0, null), n
        },
        useId: function() {
            var e = Yt(),
                t = De.identifierPrefix;
            if (ye) {
                var n = hn,
                    r = pn;
                n = (r & ~(1 << 32 - Dt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ro++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = B0++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    G0 = {
        readContext: jt,
        useCallback: tm,
        useContext: jt,
        useEffect: Rc,
        useImperativeHandle: em,
        useInsertionEffect: Xh,
        useLayoutEffect: Zh,
        useMemo: nm,
        useReducer: Ea,
        useRef: qh,
        useState: function() {
            return Ea(_o)
        },
        useDebugValue: _c,
        useDeferredValue: function(e) {
            var t = Pt();
            return rm(t, Oe.memoizedState, e)
        },
        useTransition: function() {
            var e = Ea(_o)[0],
                t = Pt().memoizedState;
            return [e, t]
        },
        useMutableSource: Bh,
        useSyncExternalStore: Wh,
        useId: sm,
        unstable_isNewReconciler: !1
    },
    Y0 = {
        readContext: jt,
        useCallback: tm,
        useContext: jt,
        useEffect: Rc,
        useImperativeHandle: em,
        useInsertionEffect: Xh,
        useLayoutEffect: Zh,
        useMemo: nm,
        useReducer: Ca,
        useRef: qh,
        useState: function() {
            return Ca(_o)
        },
        useDebugValue: _c,
        useDeferredValue: function(e) {
            var t = Pt();
            return Oe === null ? t.memoizedState = e : rm(t, Oe.memoizedState, e)
        },
        useTransition: function() {
            var e = Ca(_o)[0],
                t = Pt().memoizedState;
            return [e, t]
        },
        useMutableSource: Bh,
        useSyncExternalStore: Wh,
        useId: sm,
        unstable_isNewReconciler: !1
    };

function _t(e, t) {
    if (e && e.defaultProps) {
        t = be({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function vu(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : be({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Ol = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? _r(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ze(),
            s = Zn(e),
            o = gn(r, s);
        o.payload = t, n != null && (o.callback = n), t = qn(e, o, s), t !== null && (It(t, e, s, r), Ai(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ze(),
            s = Zn(e),
            o = gn(r, s);
        o.tag = 1, o.payload = t, n != null && (o.callback = n), t = qn(e, o, s), t !== null && (It(t, e, s, r), Ai(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ze(),
            r = Zn(e),
            s = gn(n, r);
        s.tag = 2, t != null && (s.callback = t), t = qn(e, s, r), t !== null && (It(t, e, r, n), Ai(t, e, r))
    }
};

function rf(e, t, n, r, s, o, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Co(n, r) || !Co(s, o) : !0
}

function am(e, t, n) {
    var r = !1,
        s = nr,
        o = t.contextType;
    return typeof o == "object" && o !== null ? o = jt(o) : (s = at(t) ? Er : Qe.current, r = t.contextTypes, o = (r = r != null) ? vs(e, s) : nr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ol, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = o), t
}

function sf(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ol.enqueueReplaceState(t, t.state, null)
}

function yu(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, Ec(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? s.context = jt(o) : (o = at(t) ? Er : Qe.current, s.context = vs(e, o)), s.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (vu(e, t, o, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && Ol.enqueueReplaceState(s, s.state, null), ol(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}

function bs(e, t) {
    try {
        var n = "",
            r = t;
        do n += Ey(r), r = r.return; while (r);
        var s = n
    } catch (o) {
        s = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}

function Na(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function xu(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var q0 = typeof WeakMap == "function" ? WeakMap : Map;

function um(e, t, n) {
    n = gn(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        cl || (cl = !0, Tu = r), xu(e, t)
    }, n
}

function cm(e, t, n) {
    n = gn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var s = t.value;
        n.payload = function() {
            return r(s)
        }, n.callback = function() {
            xu(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
        xu(e, t), typeof r != "function" && (Xn === null ? Xn = new Set([this]) : Xn.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: i !== null ? i : ""
        })
    }), n
}

function of (e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new q0;
        var s = new Set;
        r.set(t, s)
    } else s = r.get(t), s === void 0 && (s = new Set, r.set(t, s));
    s.has(n) || (s.add(n), e = cx.bind(null, e, t, n), t.then(e, e))
}

function lf(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function af(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = s, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = gn(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e)
}
var X0 = En.ReactCurrentOwner,
    it = !1;

function Ye(e, t, n, r) {
    t.child = e === null ? zh(t, null, n, r) : xs(t, e.child, n, r)
}

function uf(e, t, n, r, s) {
    n = n.render;
    var o = t.ref;
    return ts(t, s), r = Pc(e, t, n, r, o, s), n = Tc(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, wn(e, t, s)) : (ye && n && gc(t), t.flags |= 1, Ye(e, t, r, s), t.child)
}

function cf(e, t, n, r, s) {
    if (e === null) {
        var o = n.type;
        return typeof o == "function" && !zc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, dm(e, t, o, r, s)) : (e = Ii(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (o = e.child, !(e.lanes & s)) {
        var i = o.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Co, n(i, r) && e.ref === t.ref) return wn(e, t, s)
    }
    return t.flags |= 1, e = Jn(o, r), e.ref = t.ref, e.return = t, t.child = e
}

function dm(e, t, n, r, s) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (Co(o, r) && e.ref === t.ref)
            if (it = !1, t.pendingProps = r = o, (e.lanes & s) !== 0) e.flags & 131072 && (it = !0);
            else return t.lanes = e.lanes, wn(e, t, s)
    }
    return wu(e, t, n, r, s)
}

function fm(e, t, n) {
    var r = t.pendingProps,
        s = r.children,
        o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, fe(qr, ft), ft |= n;
        else {
            if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, fe(qr, ft), ft |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = o !== null ? o.baseLanes : n, fe(qr, ft), ft |= r
        }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, fe(qr, ft), ft |= r;
    return Ye(e, t, s, n), t.child
}

function pm(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function wu(e, t, n, r, s) {
    var o = at(n) ? Er : Qe.current;
    return o = vs(t, o), ts(t, s), n = Pc(e, t, n, r, o, s), r = Tc(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, wn(e, t, s)) : (ye && r && gc(t), t.flags |= 1, Ye(e, t, n, s), t.child)
}

function df(e, t, n, r, s) {
    if (at(n)) {
        var o = !0;
        el(t)
    } else o = !1;
    if (ts(t, s), t.stateNode === null) Mi(e, t), am(t, n, r), yu(t, n, r, s), r = !0;
    else if (e === null) {
        var i = t.stateNode,
            l = t.memoizedProps;
        i.props = l;
        var a = i.context,
            c = n.contextType;
        typeof c == "object" && c !== null ? c = jt(c) : (c = at(n) ? Er : Qe.current, c = vs(t, c));
        var p = n.getDerivedStateFromProps,
            f = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
        f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (l !== r || a !== c) && sf(t, i, r, c), On = !1;
        var d = t.memoizedState;
        i.state = d, ol(t, r, i, s), a = t.memoizedState, l !== r || d !== a || lt.current || On ? (typeof p == "function" && (vu(t, n, p, r), a = t.memoizedState), (l = On || rf(t, n, l, r, d, a, c)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), i.props = r, i.state = a, i.context = c, r = l) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        i = t.stateNode, Vh(e, t), l = t.memoizedProps, c = t.type === t.elementType ? l : _t(t.type, l), i.props = c, f = t.pendingProps, d = i.context, a = n.contextType, typeof a == "object" && a !== null ? a = jt(a) : (a = at(n) ? Er : Qe.current, a = vs(t, a));
        var y = n.getDerivedStateFromProps;
        (p = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (l !== f || d !== a) && sf(t, i, r, a), On = !1, d = t.memoizedState, i.state = d, ol(t, r, i, s);
        var w = t.memoizedState;
        l !== f || d !== w || lt.current || On ? (typeof y == "function" && (vu(t, n, y, r), w = t.memoizedState), (c = On || rf(t, n, c, r, d, w, a) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, w, a), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, w, a)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), i.props = r, i.state = w, i.context = a, r = c) : (typeof i.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return bu(e, t, n, r, o, s)
}

function bu(e, t, n, r, s, o) {
    pm(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return s && Yd(t, n, !1), wn(e, t, o);
    r = t.stateNode, X0.current = t;
    var l = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = xs(t, e.child, null, o), t.child = xs(t, null, l, o)) : Ye(e, t, l, o), t.memoizedState = r.state, s && Yd(t, n, !0), t.child
}

function hm(e) {
    var t = e.stateNode;
    t.pendingContext ? Gd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Gd(e, t.context, !1), Cc(e, t.containerInfo)
}

function ff(e, t, n, r, s) {
    return ys(), yc(s), t.flags |= 256, Ye(e, t, n, r), t.child
}
var Su = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function Eu(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function mm(e, t, n) {
    var r = t.pendingProps,
        s = xe.current,
        o = !1,
        i = (t.flags & 128) !== 0,
        l;
    if ((l = i) || (l = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), fe(xe, s & 1), e === null) return mu(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = {
        mode: "hidden",
        children: i
    }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Ll(i, r, 0, null), e = Sr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Eu(n), t.memoizedState = Su, e) : Ac(t, i));
    if (s = e.memoizedState, s !== null && (l = s.dehydrated, l !== null)) return Z0(e, t, i, r, l, s, n);
    if (o) {
        o = r.fallback, i = t.mode, s = e.child, l = s.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(i & 1) && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Jn(s, a), r.subtreeFlags = s.subtreeFlags & 14680064), l !== null ? o = Jn(l, o) : (o = Sr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Eu(n) : {
            baseLanes: i.baseLanes | n,
            cachePool: null,
            transitions: i.transitions
        }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Su, r
    }
    return o = e.child, e = o.sibling, r = Jn(o, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function Ac(e, t) {
    return t = Ll({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function mi(e, t, n, r) {
    return r !== null && yc(r), xs(t, e.child, null, n), e = Ac(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function Z0(e, t, n, r, s, o, i) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = Na(Error(F(422))), mi(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, s = t.mode, r = Ll({
        mode: "visible",
        children: r.children
    }, s, 0, null), o = Sr(o, s, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && xs(t, e.child, null, i), t.child.memoizedState = Eu(i), t.memoizedState = Su, o);
    if (!(t.mode & 1)) return mi(e, t, i, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset, r) var l = r.dgst;
        return r = l, o = Error(F(419)), r = Na(o, r, void 0), mi(e, t, i, r)
    }
    if (l = (i & e.childLanes) !== 0, it || l) {
        if (r = De, r !== null) {
            switch (i & -i) {
                case 4:
                    s = 2;
                    break;
                case 16:
                    s = 8;
                    break;
                case 64:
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
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    s = 32;
                    break;
                case 536870912:
                    s = 268435456;
                    break;
                default:
                    s = 0
            }
            s = s & (r.suspendedLanes | i) ? 0 : s, s !== 0 && s !== o.retryLane && (o.retryLane = s, xn(e, s), It(r, e, s, -1))
        }
        return Ic(), r = Na(Error(F(421))), mi(e, t, i, r)
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = dx.bind(null, e), s._reactRetry = t, null) : (e = o.treeContext, ht = Yn(s.nextSibling), mt = t, ye = !0, Mt = null, e !== null && (Et[Ct++] = pn, Et[Ct++] = hn, Et[Ct++] = Cr, pn = e.id, hn = e.overflow, Cr = t), t = Ac(t, r.children), t.flags |= 4096, t)
}

function pf(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), gu(e.return, t, n)
}

function ka(e, t, n, r, s) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = s)
}

function gm(e, t, n) {
    var r = t.pendingProps,
        s = r.revealOrder,
        o = r.tail;
    if (Ye(e, t, r.children, n), r = xe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && pf(e, n, t);
            else if (e.tag === 19) pf(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (fe(xe, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (s) {
        case "forwards":
            for (n = t.child, s = null; n !== null;) e = n.alternate, e !== null && il(e) === null && (s = n), n = n.sibling;
            n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), ka(t, !1, s, n, o);
            break;
        case "backwards":
            for (n = null, s = t.child, t.child = null; s !== null;) {
                if (e = s.alternate, e !== null && il(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling, s.sibling = n, n = s, s = e
            }
            ka(t, !0, n, null, o);
            break;
        case "together":
            ka(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function Mi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function wn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), kr |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(F(153));
    if (t.child !== null) {
        for (e = t.child, n = Jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Jn(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function J0(e, t, n) {
    switch (t.tag) {
        case 3:
            hm(t), ys();
            break;
        case 5:
            Uh(t);
            break;
        case 1:
            at(t.type) && el(t);
            break;
        case 4:
            Cc(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                s = t.memoizedProps.value;
            fe(rl, r._currentValue), r._currentValue = s;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (fe(xe, xe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? mm(e, t, n) : (fe(xe, xe.current & 1), e = wn(e, t, n), e !== null ? e.sibling : null);
            fe(xe, xe.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return gm(e, t, n);
                t.flags |= 128
            }
            if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), fe(xe, xe.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, fm(e, t, n)
    }
    return wn(e, t, n)
}
var vm, Cu, ym, xm;
vm = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
Cu = function() {};
ym = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode, mr(nn.current);
        var o = null;
        switch (n) {
            case "input":
                s = Qa(e, s), r = Qa(e, r), o = [];
                break;
            case "select":
                s = be({}, s, {
                    value: void 0
                }), r = be({}, r, {
                    value: void 0
                }), o = [];
                break;
            case "textarea":
                s = Ya(e, s), r = Ya(e, r), o = [];
                break;
            default:
                typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Zi)
        }
        Xa(n, r);
        var i;
        n = null;
        for (c in s)
            if (!r.hasOwnProperty(c) && s.hasOwnProperty(c) && s[c] != null)
                if (c === "style") {
                    var l = s[c];
                    for (i in l) l.hasOwnProperty(i) && (n || (n = {}), n[i] = "")
                } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (vo.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
        for (c in r) {
            var a = r[c];
            if (l = s != null ? s[c] : void 0, r.hasOwnProperty(c) && a !== l && (a != null || l != null))
                if (c === "style")
                    if (l) {
                        for (i in l) !l.hasOwnProperty(i) || a && a.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
                        for (i in a) a.hasOwnProperty(i) && l[i] !== a[i] && (n || (n = {}), n[i] = a[i])
                    } else n || (o || (o = []), o.push(c, n)), n = a;
            else c === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (o = o || []).push(c, a)) : c === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(c, "" + a) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (vo.hasOwnProperty(c) ? (a != null && c === "onScroll" && ge("scroll", e), o || l === a || (o = [])) : (o = o || []).push(c, a))
        }
        n && (o = o || []).push("style", n);
        var c = o;
        (t.updateQueue = c) && (t.flags |= 4)
    }
};
xm = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function Us(e, t) {
    if (!ye) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function Be(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else
        for (s = e.child; s !== null;) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function ex(e, t, n) {
    var r = t.pendingProps;
    switch (vc(t), t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Be(t), null;
        case 1:
            return at(t.type) && Ji(), Be(t), null;
        case 3:
            return r = t.stateNode, ws(), ve(lt), ve(Qe), kc(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (pi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Mt !== null && (Au(Mt), Mt = null))), Cu(e, t), Be(t), null;
        case 5:
            Nc(t);
            var s = mr(To.current);
            if (n = t.type, e !== null && t.stateNode != null) ym(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(F(166));
                    return Be(t), null
                }
                if (e = mr(nn.current), pi(t)) {
                    r = t.stateNode, n = t.type;
                    var o = t.memoizedProps;
                    switch (r[Jt] = t, r[jo] = o, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            ge("cancel", r), ge("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            ge("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (s = 0; s < Xs.length; s++) ge(Xs[s], r);
                            break;
                        case "source":
                            ge("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            ge("error", r), ge("load", r);
                            break;
                        case "details":
                            ge("toggle", r);
                            break;
                        case "input":
                            bd(r, o), ge("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!o.multiple
                            }, ge("invalid", r);
                            break;
                        case "textarea":
                            Ed(r, o), ge("invalid", r)
                    }
                    Xa(n, o), s = null;
                    for (var i in o)
                        if (o.hasOwnProperty(i)) {
                            var l = o[i];
                            i === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && fi(r.textContent, l, e), s = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && fi(r.textContent, l, e), s = ["children", "" + l]) : vo.hasOwnProperty(i) && l != null && i === "onScroll" && ge("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            si(r), Sd(r, o, !0);
                            break;
                        case "textarea":
                            si(r), Cd(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof o.onClick == "function" && (r.onclick = Zi)
                    }
                    r = s, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    i = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Kp(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, {
                        is: r.is
                    }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Jt] = t, e[jo] = r, vm(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (i = Za(n, r), n) {
                            case "dialog":
                                ge("cancel", e), ge("close", e), s = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                ge("load", e), s = r;
                                break;
                            case "video":
                            case "audio":
                                for (s = 0; s < Xs.length; s++) ge(Xs[s], e);
                                s = r;
                                break;
                            case "source":
                                ge("error", e), s = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                ge("error", e), ge("load", e), s = r;
                                break;
                            case "details":
                                ge("toggle", e), s = r;
                                break;
                            case "input":
                                bd(e, r), s = Qa(e, r), ge("invalid", e);
                                break;
                            case "option":
                                s = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, s = be({}, r, {
                                    value: void 0
                                }), ge("invalid", e);
                                break;
                            case "textarea":
                                Ed(e, r), s = Ya(e, r), ge("invalid", e);
                                break;
                            default:
                                s = r
                        }
                        Xa(n, s),
                        l = s;
                        for (o in l)
                            if (l.hasOwnProperty(o)) {
                                var a = l[o];
                                o === "style" ? qp(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Gp(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && yo(e, a) : typeof a == "number" && yo(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (vo.hasOwnProperty(o) ? a != null && o === "onScroll" && ge("scroll", e) : a != null && nc(e, o, a, i))
                            }
                        switch (n) {
                            case "input":
                                si(e), Sd(e, r, !1);
                                break;
                            case "textarea":
                                si(e), Cd(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + tr(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, o = r.value, o != null ? Xr(e, !!r.multiple, o, !1) : r.defaultValue != null && Xr(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof s.onClick == "function" && (e.onclick = Zi)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return Be(t), null;
        case 6:
            if (e && t.stateNode != null) xm(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(F(166));
                if (n = mr(To.current), mr(nn.current), pi(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[Jt] = t, (o = r.nodeValue !== n) && (e = mt, e !== null)) switch (e.tag) {
                        case 3:
                            fi(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && fi(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    o && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Jt] = t, t.stateNode = r
            }
            return Be(t), null;
        case 13:
            if (ve(xe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (ye && ht !== null && t.mode & 1 && !(t.flags & 128)) Dh(), ys(), t.flags |= 98560, o = !1;
                else if (o = pi(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!o) throw Error(F(318));
                        if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(F(317));
                        o[Jt] = t
                    } else ys(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    Be(t), o = !1
                } else Mt !== null && (Au(Mt), Mt = null), o = !0;
                if (!o) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || xe.current & 1 ? Me === 0 && (Me = 3) : Ic())), t.updateQueue !== null && (t.flags |= 4), Be(t), null);
        case 4:
            return ws(), Cu(e, t), e === null && No(t.stateNode.containerInfo), Be(t), null;
        case 10:
            return bc(t.type._context), Be(t), null;
        case 17:
            return at(t.type) && Ji(), Be(t), null;
        case 19:
            if (ve(xe), o = t.memoizedState, o === null) return Be(t), null;
            if (r = (t.flags & 128) !== 0, i = o.rendering, i === null)
                if (r) Us(o, !1);
                else {
                    if (Me !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (i = il(e), i !== null) {
                                for (t.flags |= 128, Us(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return fe(xe, xe.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    o.tail !== null && je() > Ss && (t.flags |= 128, r = !0, Us(o, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = il(i), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Us(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ye) return Be(t), null
                    } else 2 * je() - o.renderingStartTime > Ss && n !== 1073741824 && (t.flags |= 128, r = !0, Us(o, !1), t.lanes = 4194304);
                o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i)
            }
            return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = je(), t.sibling = null, n = xe.current, fe(xe, r ? n & 1 | 2 : n & 1), t) : (Be(t), null);
        case 22:
        case 23:
            return Dc(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ft & 1073741824 && (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Be(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(F(156, t.tag))
}

function tx(e, t) {
    switch (vc(t), t.tag) {
        case 1:
            return at(t.type) && Ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return ws(), ve(lt), ve(Qe), kc(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return Nc(t), null;
        case 13:
            if (ve(xe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(F(340));
                ys()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return ve(xe), null;
        case 4:
            return ws(), null;
        case 10:
            return bc(t.type._context), null;
        case 22:
        case 23:
            return Dc(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var gi = !1,
    He = !1,
    nx = typeof WeakSet == "function" ? WeakSet : Set,
    H = null;

function Yr(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            Ne(e, t, r)
        } else n.current = null
}

function Nu(e, t, n) {
    try {
        n()
    } catch (r) {
        Ne(e, t, r)
    }
}
var hf = !1;

function rx(e, t) {
    if (au = Yi, e = Ch(), mc(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var s = r.anchorOffset,
                    o = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, o.nodeType
                } catch {
                    n = null;
                    break e
                }
                var i = 0,
                    l = -1,
                    a = -1,
                    c = 0,
                    p = 0,
                    f = e,
                    d = null;
                t: for (;;) {
                    for (var y; f !== n || s !== 0 && f.nodeType !== 3 || (l = i + s), f !== o || r !== 0 && f.nodeType !== 3 || (a = i + r), f.nodeType === 3 && (i += f.nodeValue.length), (y = f.firstChild) !== null;) d = f, f = y;
                    for (;;) {
                        if (f === e) break t;
                        if (d === n && ++c === s && (l = i), d === o && ++p === r && (a = i), (y = f.nextSibling) !== null) break;
                        f = d, d = f.parentNode
                    }
                    f = y
                }
                n = l === -1 || a === -1 ? null : {
                    start: l,
                    end: a
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (uu = {
            focusedElem: e,
            selectionRange: n
        }, Yi = !1, H = t; H !== null;)
        if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
        else
            for (; H !== null;) {
                t = H;
                try {
                    var w = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (w !== null) {
                                var v = w.memoizedProps,
                                    b = w.memoizedState,
                                    m = t.stateNode,
                                    h = m.getSnapshotBeforeUpdate(t.elementType === t.type ? v : _t(t.type, v), b);
                                m.__reactInternalSnapshotBeforeUpdate = h
                            }
                            break;
                        case 3:
                            var g = t.stateNode.containerInfo;
                            g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(F(163))
                    }
                } catch (E) {
                    Ne(t, t.return, E)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, H = e;
                    break
                }
                H = t.return
            }
    return w = hf, hf = !1, w
}

function ao(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var o = s.destroy;
                s.destroy = void 0, o !== void 0 && Nu(t, n, o)
            }
            s = s.next
        } while (s !== r)
    }
}

function Fl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function ku(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function wm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, wm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Jt], delete t[jo], delete t[fu], delete t[z0], delete t[$0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function bm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function mf(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || bm(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function ju(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Zi));
    else if (r !== 4 && (e = e.child, e !== null))
        for (ju(e, t, n), e = e.sibling; e !== null;) ju(e, t, n), e = e.sibling
}

function Pu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (Pu(e, t, n), e = e.sibling; e !== null;) Pu(e, t, n), e = e.sibling
}
var Ie = null,
    Ft = !1;

function Pn(e, t, n) {
    for (n = n.child; n !== null;) Sm(e, t, n), n = n.sibling
}

function Sm(e, t, n) {
    if (tn && typeof tn.onCommitFiberUnmount == "function") try {
        tn.onCommitFiberUnmount(kl, n)
    } catch {}
    switch (n.tag) {
        case 5:
            He || Yr(n, t);
        case 6:
            var r = Ie,
                s = Ft;
            Ie = null, Pn(e, t, n), Ie = r, Ft = s, Ie !== null && (Ft ? (e = Ie, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ie.removeChild(n.stateNode));
            break;
        case 18:
            Ie !== null && (Ft ? (e = Ie, n = n.stateNode, e.nodeType === 8 ? xa(e.parentNode, n) : e.nodeType === 1 && xa(e, n), So(e)) : xa(Ie, n.stateNode));
            break;
        case 4:
            r = Ie, s = Ft, Ie = n.stateNode.containerInfo, Ft = !0, Pn(e, t, n), Ie = r, Ft = s;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!He && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                s = r = r.next;
                do {
                    var o = s,
                        i = o.destroy;
                    o = o.tag, i !== void 0 && (o & 2 || o & 4) && Nu(n, t, i), s = s.next
                } while (s !== r)
            }
            Pn(e, t, n);
            break;
        case 1:
            if (!He && (Yr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (l) {
                Ne(n, t, l)
            }
            Pn(e, t, n);
            break;
        case 21:
            Pn(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (He = (r = He) || n.memoizedState !== null, Pn(e, t, n), He = r) : Pn(e, t, n);
            break;
        default:
            Pn(e, t, n)
    }
}

function gf(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new nx), t.forEach(function(r) {
            var s = fx.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(s, s))
        })
    }
}

function Rt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var s = n[r];
            try {
                var o = e,
                    i = t,
                    l = i;
                e: for (; l !== null;) {
                    switch (l.tag) {
                        case 5:
                            Ie = l.stateNode, Ft = !1;
                            break e;
                        case 3:
                            Ie = l.stateNode.containerInfo, Ft = !0;
                            break e;
                        case 4:
                            Ie = l.stateNode.containerInfo, Ft = !0;
                            break e
                    }
                    l = l.return
                }
                if (Ie === null) throw Error(F(160));
                Sm(o, i, s), Ie = null, Ft = !1;
                var a = s.alternate;
                a !== null && (a.return = null), s.return = null
            } catch (c) {
                Ne(s, t, c)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) Em(t, e), t = t.sibling
}

function Em(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Rt(t, e), Gt(e), r & 4) {
                try {
                    ao(3, e, e.return), Fl(3, e)
                } catch (v) {
                    Ne(e, e.return, v)
                }
                try {
                    ao(5, e, e.return)
                } catch (v) {
                    Ne(e, e.return, v)
                }
            }
            break;
        case 1:
            Rt(t, e), Gt(e), r & 512 && n !== null && Yr(n, n.return);
            break;
        case 5:
            if (Rt(t, e), Gt(e), r & 512 && n !== null && Yr(n, n.return), e.flags & 32) {
                var s = e.stateNode;
                try {
                    yo(s, "")
                } catch (v) {
                    Ne(e, e.return, v)
                }
            }
            if (r & 4 && (s = e.stateNode, s != null)) {
                var o = e.memoizedProps,
                    i = n !== null ? n.memoizedProps : o,
                    l = e.type,
                    a = e.updateQueue;
                if (e.updateQueue = null, a !== null) try {
                    l === "input" && o.type === "radio" && o.name != null && Hp(s, o), Za(l, i);
                    var c = Za(l, o);
                    for (i = 0; i < a.length; i += 2) {
                        var p = a[i],
                            f = a[i + 1];
                        p === "style" ? qp(s, f) : p === "dangerouslySetInnerHTML" ? Gp(s, f) : p === "children" ? yo(s, f) : nc(s, p, f, c)
                    }
                    switch (l) {
                        case "input":
                            Ka(s, o);
                            break;
                        case "textarea":
                            Qp(s, o);
                            break;
                        case "select":
                            var d = s._wrapperState.wasMultiple;
                            s._wrapperState.wasMultiple = !!o.multiple;
                            var y = o.value;
                            y != null ? Xr(s, !!o.multiple, y, !1) : d !== !!o.multiple && (o.defaultValue != null ? Xr(s, !!o.multiple, o.defaultValue, !0) : Xr(s, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    s[jo] = o
                } catch (v) {
                    Ne(e, e.return, v)
                }
            }
            break;
        case 6:
            if (Rt(t, e), Gt(e), r & 4) {
                if (e.stateNode === null) throw Error(F(162));
                s = e.stateNode, o = e.memoizedProps;
                try {
                    s.nodeValue = o
                } catch (v) {
                    Ne(e, e.return, v)
                }
            }
            break;
        case 3:
            if (Rt(t, e), Gt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                So(t.containerInfo)
            } catch (v) {
                Ne(e, e.return, v)
            }
            break;
        case 4:
            Rt(t, e), Gt(e);
            break;
        case 13:
            Rt(t, e), Gt(e), s = e.child, s.flags & 8192 && (o = s.memoizedState !== null, s.stateNode.isHidden = o, !o || s.alternate !== null && s.alternate.memoizedState !== null || (Mc = je())), r & 4 && gf(e);
            break;
        case 22:
            if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (He = (c = He) || p, Rt(t, e), He = c) : Rt(t, e), Gt(e), r & 8192) {
                if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !p && e.mode & 1)
                    for (H = e, p = e.child; p !== null;) {
                        for (f = H = p; H !== null;) {
                            switch (d = H, y = d.child, d.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    ao(4, d, d.return);
                                    break;
                                case 1:
                                    Yr(d, d.return);
                                    var w = d.stateNode;
                                    if (typeof w.componentWillUnmount == "function") {
                                        r = d, n = d.return;
                                        try {
                                            t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount()
                                        } catch (v) {
                                            Ne(r, n, v)
                                        }
                                    }
                                    break;
                                case 5:
                                    Yr(d, d.return);
                                    break;
                                case 22:
                                    if (d.memoizedState !== null) {
                                        yf(f);
                                        continue
                                    }
                            }
                            y !== null ? (y.return = d, H = y) : yf(f)
                        }
                        p = p.sibling
                    }
                e: for (p = null, f = e;;) {
                    if (f.tag === 5) {
                        if (p === null) {
                            p = f;
                            try {
                                s = f.stateNode, c ? (o = s.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = f.stateNode, a = f.memoizedProps.style, i = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = Yp("display", i))
                            } catch (v) {
                                Ne(e, e.return, v)
                            }
                        }
                    } else if (f.tag === 6) {
                        if (p === null) try {
                            f.stateNode.nodeValue = c ? "" : f.memoizedProps
                        } catch (v) {
                            Ne(e, e.return, v)
                        }
                    } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                        f.child.return = f, f = f.child;
                        continue
                    }
                    if (f === e) break e;
                    for (; f.sibling === null;) {
                        if (f.return === null || f.return === e) break e;
                        p === f && (p = null), f = f.return
                    }
                    p === f && (p = null), f.sibling.return = f.return, f = f.sibling
                }
            }
            break;
        case 19:
            Rt(t, e), Gt(e), r & 4 && gf(e);
            break;
        case 21:
            break;
        default:
            Rt(t, e), Gt(e)
    }
}

function Gt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (bm(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(F(160))
            }
            switch (r.tag) {
                case 5:
                    var s = r.stateNode;
                    r.flags & 32 && (yo(s, ""), r.flags &= -33);
                    var o = mf(e);
                    Pu(e, o, s);
                    break;
                case 3:
                case 4:
                    var i = r.stateNode.containerInfo,
                        l = mf(e);
                    ju(e, l, i);
                    break;
                default:
                    throw Error(F(161))
            }
        }
        catch (a) {
            Ne(e, e.return, a)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function sx(e, t, n) {
    H = e, Cm(e)
}

function Cm(e, t, n) {
    for (var r = (e.mode & 1) !== 0; H !== null;) {
        var s = H,
            o = s.child;
        if (s.tag === 22 && r) {
            var i = s.memoizedState !== null || gi;
            if (!i) {
                var l = s.alternate,
                    a = l !== null && l.memoizedState !== null || He;
                l = gi;
                var c = He;
                if (gi = i, (He = a) && !c)
                    for (H = s; H !== null;) i = H, a = i.child, i.tag === 22 && i.memoizedState !== null ? xf(s) : a !== null ? (a.return = i, H = a) : xf(s);
                for (; o !== null;) H = o, Cm(o), o = o.sibling;
                H = s, gi = l, He = c
            }
            vf(e)
        } else s.subtreeFlags & 8772 && o !== null ? (o.return = s, H = o) : vf(e)
    }
}

function vf(e) {
    for (; H !== null;) {
        var t = H;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        He || Fl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !He)
                            if (n === null) r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : _t(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && ef(t, o, r);
                        break;
                    case 3:
                        var i = t.updateQueue;
                        if (i !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            ef(t, i, n)
                        }
                        break;
                    case 5:
                        var l = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = l;
                            var a = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    a.autoFocus && n.focus();
                                    break;
                                case "img":
                                    a.src && (n.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var c = t.alternate;
                            if (c !== null) {
                                var p = c.memoizedState;
                                if (p !== null) {
                                    var f = p.dehydrated;
                                    f !== null && So(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(F(163))
                }
                He || t.flags & 512 && ku(t)
            } catch (d) {
                Ne(t, t.return, d)
            }
        }
        if (t === e) {
            H = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, H = n;
            break
        }
        H = t.return
    }
}

function yf(e) {
    for (; H !== null;) {
        var t = H;
        if (t === e) {
            H = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, H = n;
            break
        }
        H = t.return
    }
}

function xf(e) {
    for (; H !== null;) {
        var t = H;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Fl(4, t)
                    } catch (a) {
                        Ne(t, n, a)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var s = t.return;
                        try {
                            r.componentDidMount()
                        } catch (a) {
                            Ne(t, s, a)
                        }
                    }
                    var o = t.return;
                    try {
                        ku(t)
                    } catch (a) {
                        Ne(t, o, a)
                    }
                    break;
                case 5:
                    var i = t.return;
                    try {
                        ku(t)
                    } catch (a) {
                        Ne(t, i, a)
                    }
            }
        } catch (a) {
            Ne(t, t.return, a)
        }
        if (t === e) {
            H = null;
            break
        }
        var l = t.sibling;
        if (l !== null) {
            l.return = t.return, H = l;
            break
        }
        H = t.return
    }
}
var ox = Math.ceil,
    ul = En.ReactCurrentDispatcher,
    Oc = En.ReactCurrentOwner,
    kt = En.ReactCurrentBatchConfig,
    ie = 0,
    De = null,
    Re = null,
    ze = 0,
    ft = 0,
    qr = ar(0),
    Me = 0,
    Oo = null,
    kr = 0,
    Ml = 0,
    Fc = 0,
    uo = null,
    ot = null,
    Mc = 0,
    Ss = 1 / 0,
    dn = null,
    cl = !1,
    Tu = null,
    Xn = null,
    vi = !1,
    Bn = null,
    dl = 0,
    co = 0,
    Ru = null,
    Li = -1,
    Di = 0;

function Ze() {
    return ie & 6 ? je() : Li !== -1 ? Li : Li = je()
}

function Zn(e) {
    return e.mode & 1 ? ie & 2 && ze !== 0 ? ze & -ze : U0.transition !== null ? (Di === 0 && (Di = ah()), Di) : (e = ae, e !== 0 || (e = window.event, e = e === void 0 ? 16 : mh(e.type)), e) : 1
}

function It(e, t, n, r) {
    if (50 < co) throw co = 0, Ru = null, Error(F(185));
    Bo(e, n, r), (!(ie & 2) || e !== De) && (e === De && (!(ie & 2) && (Ml |= n), Me === 4 && Mn(e, ze)), ut(e, r), n === 1 && ie === 0 && !(t.mode & 1) && (Ss = je() + 500, _l && ur()))
}

function ut(e, t) {
    var n = e.callbackNode;
    Uy(e, t);
    var r = Gi(e, e === De ? ze : 0);
    if (r === 0) n !== null && jd(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && jd(n), t === 1) e.tag === 0 ? V0(wf.bind(null, e)) : Fh(wf.bind(null, e)), D0(function() {
            !(ie & 6) && ur()
        }), n = null;
        else {
            switch (uh(r)) {
                case 1:
                    n = lc;
                    break;
                case 4:
                    n = ih;
                    break;
                case 16:
                    n = Ki;
                    break;
                case 536870912:
                    n = lh;
                    break;
                default:
                    n = Ki
            }
            n = Am(n, Nm.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function Nm(e, t) {
    if (Li = -1, Di = 0, ie & 6) throw Error(F(327));
    var n = e.callbackNode;
    if (ns() && e.callbackNode !== n) return null;
    var r = Gi(e, e === De ? ze : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = fl(e, r);
    else {
        t = r;
        var s = ie;
        ie |= 2;
        var o = jm();
        (De !== e || ze !== t) && (dn = null, Ss = je() + 500, br(e, t));
        do try {
            ax();
            break
        } catch (l) {
            km(e, l)
        }
        while (!0);
        wc(), ul.current = o, ie = s, Re !== null ? t = 0 : (De = null, ze = 0, t = Me)
    }
    if (t !== 0) {
        if (t === 2 && (s = ru(e), s !== 0 && (r = s, t = _u(e, s))), t === 1) throw n = Oo, br(e, 0), Mn(e, r), ut(e, je()), n;
        if (t === 6) Mn(e, r);
        else {
            if (s = e.current.alternate, !(r & 30) && !ix(s) && (t = fl(e, r), t === 2 && (o = ru(e), o !== 0 && (r = o, t = _u(e, o))), t === 1)) throw n = Oo, br(e, 0), Mn(e, r), ut(e, je()), n;
            switch (e.finishedWork = s, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(F(345));
                case 2:
                    fr(e, ot, dn);
                    break;
                case 3:
                    if (Mn(e, r), (r & 130023424) === r && (t = Mc + 500 - je(), 10 < t)) {
                        if (Gi(e, 0) !== 0) break;
                        if (s = e.suspendedLanes, (s & r) !== r) {
                            Ze(), e.pingedLanes |= e.suspendedLanes & s;
                            break
                        }
                        e.timeoutHandle = du(fr.bind(null, e, ot, dn), t);
                        break
                    }
                    fr(e, ot, dn);
                    break;
                case 4:
                    if (Mn(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, s = -1; 0 < r;) {
                        var i = 31 - Dt(r);
                        o = 1 << i, i = t[i], i > s && (s = i), r &= ~o
                    }
                    if (r = s, r = je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * ox(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = du(fr.bind(null, e, ot, dn), r);
                        break
                    }
                    fr(e, ot, dn);
                    break;
                case 5:
                    fr(e, ot, dn);
                    break;
                default:
                    throw Error(F(329))
            }
        }
    }
    return ut(e, je()), e.callbackNode === n ? Nm.bind(null, e) : null
}

function _u(e, t) {
    var n = uo;
    return e.current.memoizedState.isDehydrated && (br(e, t).flags |= 256), e = fl(e, t), e !== 2 && (t = ot, ot = n, t !== null && Au(t)), e
}

function Au(e) {
    ot === null ? ot = e : ot.push.apply(ot, e)
}

function ix(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var s = n[r],
                        o = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!zt(o(), s)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function Mn(e, t) {
    for (t &= ~Fc, t &= ~Ml, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - Dt(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function wf(e) {
    if (ie & 6) throw Error(F(327));
    ns();
    var t = Gi(e, 0);
    if (!(t & 1)) return ut(e, je()), null;
    var n = fl(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = ru(e);
        r !== 0 && (t = r, n = _u(e, r))
    }
    if (n === 1) throw n = Oo, br(e, 0), Mn(e, t), ut(e, je()), n;
    if (n === 6) throw Error(F(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, fr(e, ot, dn), ut(e, je()), null
}

function Lc(e, t) {
    var n = ie;
    ie |= 1;
    try {
        return e(t)
    } finally {
        ie = n, ie === 0 && (Ss = je() + 500, _l && ur())
    }
}

function jr(e) {
    Bn !== null && Bn.tag === 0 && !(ie & 6) && ns();
    var t = ie;
    ie |= 1;
    var n = kt.transition,
        r = ae;
    try {
        if (kt.transition = null, ae = 1, e) return e()
    } finally {
        ae = r, kt.transition = n, ie = t, !(ie & 6) && ur()
    }
}

function Dc() {
    ft = qr.current, ve(qr)
}

function br(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, L0(n)), Re !== null)
        for (n = Re.return; n !== null;) {
            var r = n;
            switch (vc(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && Ji();
                    break;
                case 3:
                    ws(), ve(lt), ve(Qe), kc();
                    break;
                case 5:
                    Nc(r);
                    break;
                case 4:
                    ws();
                    break;
                case 13:
                    ve(xe);
                    break;
                case 19:
                    ve(xe);
                    break;
                case 10:
                    bc(r.type._context);
                    break;
                case 22:
                case 23:
                    Dc()
            }
            n = n.return
        }
    if (De = e, Re = e = Jn(e.current, null), ze = ft = t, Me = 0, Oo = null, Fc = Ml = kr = 0, ot = uo = null, hr !== null) {
        for (t = 0; t < hr.length; t++)
            if (n = hr[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var s = r.next,
                    o = n.pending;
                if (o !== null) {
                    var i = o.next;
                    o.next = s, r.next = i
                }
                n.pending = r
            }
        hr = null
    }
    return e
}

function km(e, t) {
    do {
        var n = Re;
        try {
            if (wc(), Oi.current = al, ll) {
                for (var r = we.memoizedState; r !== null;) {
                    var s = r.queue;
                    s !== null && (s.pending = null), r = r.next
                }
                ll = !1
            }
            if (Nr = 0, Le = Oe = we = null, lo = !1, Ro = 0, Oc.current = null, n === null || n.return === null) {
                Me = 1, Oo = t, Re = null;
                break
            }
            e: {
                var o = e,
                    i = n.return,
                    l = n,
                    a = t;
                if (t = ze, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
                    var c = a,
                        p = l,
                        f = p.tag;
                    if (!(p.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var d = p.alternate;
                        d ? (p.updateQueue = d.updateQueue, p.memoizedState = d.memoizedState, p.lanes = d.lanes) : (p.updateQueue = null, p.memoizedState = null)
                    }
                    var y = lf(i);
                    if (y !== null) {
                        y.flags &= -257, af(y, i, l, o, t), y.mode & 1 && of (o, c, t), t = y, a = c;
                        var w = t.updateQueue;
                        if (w === null) {
                            var v = new Set;
                            v.add(a), t.updateQueue = v
                        } else w.add(a);
                        break e
                    } else {
                        if (!(t & 1)) { of (o, c, t), Ic();
                            break e
                        }
                        a = Error(F(426))
                    }
                } else if (ye && l.mode & 1) {
                    var b = lf(i);
                    if (b !== null) {
                        !(b.flags & 65536) && (b.flags |= 256), af(b, i, l, o, t), yc(bs(a, l));
                        break e
                    }
                }
                o = a = bs(a, l),
                Me !== 4 && (Me = 2),
                uo === null ? uo = [o] : uo.push(o),
                o = i;do {
                    switch (o.tag) {
                        case 3:
                            o.flags |= 65536, t &= -t, o.lanes |= t;
                            var m = um(o, a, t);
                            Jd(o, m);
                            break e;
                        case 1:
                            l = a;
                            var h = o.type,
                                g = o.stateNode;
                            if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Xn === null || !Xn.has(g)))) {
                                o.flags |= 65536, t &= -t, o.lanes |= t;
                                var E = cm(o, l, t);
                                Jd(o, E);
                                break e
                            }
                    }
                    o = o.return
                } while (o !== null)
            }
            Tm(n)
        } catch (C) {
            t = C, Re === n && n !== null && (Re = n = n.return);
            continue
        }
        break
    } while (!0)
}

function jm() {
    var e = ul.current;
    return ul.current = al, e === null ? al : e
}

function Ic() {
    (Me === 0 || Me === 3 || Me === 2) && (Me = 4), De === null || !(kr & 268435455) && !(Ml & 268435455) || Mn(De, ze)
}

function fl(e, t) {
    var n = ie;
    ie |= 2;
    var r = jm();
    (De !== e || ze !== t) && (dn = null, br(e, t));
    do try {
        lx();
        break
    } catch (s) {
        km(e, s)
    }
    while (!0);
    if (wc(), ie = n, ul.current = r, Re !== null) throw Error(F(261));
    return De = null, ze = 0, Me
}

function lx() {
    for (; Re !== null;) Pm(Re)
}

function ax() {
    for (; Re !== null && !Oy();) Pm(Re)
}

function Pm(e) {
    var t = _m(e.alternate, e, ft);
    e.memoizedProps = e.pendingProps, t === null ? Tm(e) : Re = t, Oc.current = null
}

function Tm(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = tx(n, t), n !== null) {
                n.flags &= 32767, Re = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                Me = 6, Re = null;
                return
            }
        } else if (n = ex(n, t, ft), n !== null) {
            Re = n;
            return
        }
        if (t = t.sibling, t !== null) {
            Re = t;
            return
        }
        Re = t = e
    } while (t !== null);
    Me === 0 && (Me = 5)
}

function fr(e, t, n) {
    var r = ae,
        s = kt.transition;
    try {
        kt.transition = null, ae = 1, ux(e, t, n, r)
    } finally {
        kt.transition = s, ae = r
    }
    return null
}

function ux(e, t, n, r) {
    do ns(); while (Bn !== null);
    if (ie & 6) throw Error(F(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(F(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (By(e, o), e === De && (Re = De = null, ze = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || vi || (vi = !0, Am(Ki, function() {
            return ns(), null
        })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
        o = kt.transition, kt.transition = null;
        var i = ae;
        ae = 1;
        var l = ie;
        ie |= 4, Oc.current = null, rx(e, n), Em(n, e), T0(uu), Yi = !!au, uu = au = null, e.current = n, sx(n), Fy(), ie = l, ae = i, kt.transition = o
    } else e.current = n;
    if (vi && (vi = !1, Bn = e, dl = s), o = e.pendingLanes, o === 0 && (Xn = null), Dy(n.stateNode), ut(e, je()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, {
            componentStack: s.stack,
            digest: s.digest
        });
    if (cl) throw cl = !1, e = Tu, Tu = null, e;
    return dl & 1 && e.tag !== 0 && ns(), o = e.pendingLanes, o & 1 ? e === Ru ? co++ : (co = 0, Ru = e) : co = 0, ur(), null
}

function ns() {
    if (Bn !== null) {
        var e = uh(dl),
            t = kt.transition,
            n = ae;
        try {
            if (kt.transition = null, ae = 16 > e ? 16 : e, Bn === null) var r = !1;
            else {
                if (e = Bn, Bn = null, dl = 0, ie & 6) throw Error(F(331));
                var s = ie;
                for (ie |= 4, H = e.current; H !== null;) {
                    var o = H,
                        i = o.child;
                    if (H.flags & 16) {
                        var l = o.deletions;
                        if (l !== null) {
                            for (var a = 0; a < l.length; a++) {
                                var c = l[a];
                                for (H = c; H !== null;) {
                                    var p = H;
                                    switch (p.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            ao(8, p, o)
                                    }
                                    var f = p.child;
                                    if (f !== null) f.return = p, H = f;
                                    else
                                        for (; H !== null;) {
                                            p = H;
                                            var d = p.sibling,
                                                y = p.return;
                                            if (wm(p), p === c) {
                                                H = null;
                                                break
                                            }
                                            if (d !== null) {
                                                d.return = y, H = d;
                                                break
                                            }
                                            H = y
                                        }
                                }
                            }
                            var w = o.alternate;
                            if (w !== null) {
                                var v = w.child;
                                if (v !== null) {
                                    w.child = null;
                                    do {
                                        var b = v.sibling;
                                        v.sibling = null, v = b
                                    } while (v !== null)
                                }
                            }
                            H = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && i !== null) i.return = o, H = i;
                    else e: for (; H !== null;) {
                        if (o = H, o.flags & 2048) switch (o.tag) {
                            case 0:
                            case 11:
                            case 15:
                                ao(9, o, o.return)
                        }
                        var m = o.sibling;
                        if (m !== null) {
                            m.return = o.return, H = m;
                            break e
                        }
                        H = o.return
                    }
                }
                var h = e.current;
                for (H = h; H !== null;) {
                    i = H;
                    var g = i.child;
                    if (i.subtreeFlags & 2064 && g !== null) g.return = i, H = g;
                    else e: for (i = h; H !== null;) {
                        if (l = H, l.flags & 2048) try {
                            switch (l.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Fl(9, l)
                            }
                        } catch (C) {
                            Ne(l, l.return, C)
                        }
                        if (l === i) {
                            H = null;
                            break e
                        }
                        var E = l.sibling;
                        if (E !== null) {
                            E.return = l.return, H = E;
                            break e
                        }
                        H = l.return
                    }
                }
                if (ie = s, ur(), tn && typeof tn.onPostCommitFiberRoot == "function") try {
                    tn.onPostCommitFiberRoot(kl, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            ae = n, kt.transition = t
        }
    }
    return !1
}

function bf(e, t, n) {
    t = bs(n, t), t = um(e, t, 1), e = qn(e, t, 1), t = Ze(), e !== null && (Bo(e, 1, t), ut(e, t))
}

function Ne(e, t, n) {
    if (e.tag === 3) bf(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                bf(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Xn === null || !Xn.has(r))) {
                    e = bs(n, e), e = cm(t, e, 1), t = qn(t, e, 1), e = Ze(), t !== null && (Bo(t, 1, e), ut(t, e));
                    break
                }
            }
            t = t.return
        }
}

function cx(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ze(), e.pingedLanes |= e.suspendedLanes & n, De === e && (ze & n) === n && (Me === 4 || Me === 3 && (ze & 130023424) === ze && 500 > je() - Mc ? br(e, 0) : Fc |= n), ut(e, t)
}

function Rm(e, t) {
    t === 0 && (e.mode & 1 ? (t = li, li <<= 1, !(li & 130023424) && (li = 4194304)) : t = 1);
    var n = Ze();
    e = xn(e, t), e !== null && (Bo(e, t, n), ut(e, n))
}

function dx(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), Rm(e, n)
}

function fx(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                s = e.memoizedState;
            s !== null && (n = s.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(F(314))
    }
    r !== null && r.delete(t), Rm(e, n)
}
var _m;
_m = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || lt.current) it = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return it = !1, J0(e, t, n);
            it = !!(e.flags & 131072)
        }
    else it = !1, ye && t.flags & 1048576 && Mh(t, nl, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            Mi(e, t), e = t.pendingProps;
            var s = vs(t, Qe.current);
            ts(t, n), s = Pc(null, t, r, e, s, n);
            var o = Tc();
            return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, at(r) ? (o = !0, el(t)) : o = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, Ec(t), s.updater = Ol, t.stateNode = s, s._reactInternals = t, yu(t, r, e, n), t = bu(null, t, r, !0, o, n)) : (t.tag = 0, ye && o && gc(t), Ye(null, t, s, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (Mi(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = hx(r), e = _t(r, e), s) {
                    case 0:
                        t = wu(null, t, r, e, n);
                        break e;
                    case 1:
                        t = df(null, t, r, e, n);
                        break e;
                    case 11:
                        t = uf(null, t, r, e, n);
                        break e;
                    case 14:
                        t = cf(null, t, r, _t(r.type, e), n);
                        break e
                }
                throw Error(F(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : _t(r, s), wu(e, t, r, s, n);
        case 1:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : _t(r, s), df(e, t, r, s, n);
        case 3:
            e: {
                if (hm(t), e === null) throw Error(F(387));r = t.pendingProps,
                o = t.memoizedState,
                s = o.element,
                Vh(e, t),
                ol(t, r, null, n);
                var i = t.memoizedState;
                if (r = i.element, o.isDehydrated)
                    if (o = {
                            element: r,
                            isDehydrated: !1,
                            cache: i.cache,
                            pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                            transitions: i.transitions
                        }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                        s = bs(Error(F(423)), t), t = ff(e, t, r, n, s);
                        break e
                    } else if (r !== s) {
                    s = bs(Error(F(424)), t), t = ff(e, t, r, n, s);
                    break e
                } else
                    for (ht = Yn(t.stateNode.containerInfo.firstChild), mt = t, ye = !0, Mt = null, n = zh(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (ys(), r === s) {
                        t = wn(e, t, n);
                        break e
                    }
                    Ye(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return Uh(t), e === null && mu(t), r = t.type, s = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = s.children, cu(r, s) ? i = null : o !== null && cu(r, o) && (t.flags |= 32), pm(e, t), Ye(e, t, i, n), t.child;
        case 6:
            return e === null && mu(t), null;
        case 13:
            return mm(e, t, n);
        case 4:
            return Cc(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = xs(t, null, r, n) : Ye(e, t, r, n), t.child;
        case 11:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : _t(r, s), uf(e, t, r, s, n);
        case 7:
            return Ye(e, t, t.pendingProps, n), t.child;
        case 8:
            return Ye(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return Ye(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, s = t.pendingProps, o = t.memoizedProps, i = s.value, fe(rl, r._currentValue), r._currentValue = i, o !== null)
                    if (zt(o.value, i)) {
                        if (o.children === s.children && !lt.current) {
                            t = wn(e, t, n);
                            break e
                        }
                    } else
                        for (o = t.child, o !== null && (o.return = t); o !== null;) {
                            var l = o.dependencies;
                            if (l !== null) {
                                i = o.child;
                                for (var a = l.firstContext; a !== null;) {
                                    if (a.context === r) {
                                        if (o.tag === 1) {
                                            a = gn(-1, n & -n), a.tag = 2;
                                            var c = o.updateQueue;
                                            if (c !== null) {
                                                c = c.shared;
                                                var p = c.pending;
                                                p === null ? a.next = a : (a.next = p.next, p.next = a), c.pending = a
                                            }
                                        }
                                        o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), gu(o.return, n, t), l.lanes |= n;
                                        break
                                    }
                                    a = a.next
                                }
                            } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
                            else if (o.tag === 18) {
                                if (i = o.return, i === null) throw Error(F(341));
                                i.lanes |= n, l = i.alternate, l !== null && (l.lanes |= n), gu(i, n, t), i = o.sibling
                            } else i = o.child;
                            if (i !== null) i.return = o;
                            else
                                for (i = o; i !== null;) {
                                    if (i === t) {
                                        i = null;
                                        break
                                    }
                                    if (o = i.sibling, o !== null) {
                                        o.return = i.return, i = o;
                                        break
                                    }
                                    i = i.return
                                }
                            o = i
                        }
                Ye(e, t, s.children, n),
                t = t.child
            }
            return t;
        case 9:
            return s = t.type, r = t.pendingProps.children, ts(t, n), s = jt(s), r = r(s), t.flags |= 1, Ye(e, t, r, n), t.child;
        case 14:
            return r = t.type, s = _t(r, t.pendingProps), s = _t(r.type, s), cf(e, t, r, s, n);
        case 15:
            return dm(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : _t(r, s), Mi(e, t), t.tag = 1, at(r) ? (e = !0, el(t)) : e = !1, ts(t, n), am(t, r, s), yu(t, r, s, n), bu(null, t, r, !0, e, n);
        case 19:
            return gm(e, t, n);
        case 22:
            return fm(e, t, n)
    }
    throw Error(F(156, t.tag))
};

function Am(e, t) {
    return oh(e, t)
}

function px(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function Nt(e, t, n, r) {
    return new px(e, t, n, r)
}

function zc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function hx(e) {
    if (typeof e == "function") return zc(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === sc) return 11;
        if (e === oc) return 14
    }
    return 2
}

function Jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Nt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function Ii(e, t, n, r, s, o) {
    var i = 2;
    if (r = e, typeof e == "function") zc(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
        case $r:
            return Sr(n.children, s, o, t);
        case rc:
            i = 8, s |= 8;
            break;
        case Ua:
            return e = Nt(12, n, t, s | 2), e.elementType = Ua, e.lanes = o, e;
        case Ba:
            return e = Nt(13, n, t, s), e.elementType = Ba, e.lanes = o, e;
        case Wa:
            return e = Nt(19, n, t, s), e.elementType = Wa, e.lanes = o, e;
        case Up:
            return Ll(n, s, o, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case $p:
                    i = 10;
                    break e;
                case Vp:
                    i = 9;
                    break e;
                case sc:
                    i = 11;
                    break e;
                case oc:
                    i = 14;
                    break e;
                case An:
                    i = 16, r = null;
                    break e
            }
            throw Error(F(130, e == null ? e : typeof e, ""))
    }
    return t = Nt(i, n, t, s), t.elementType = e, t.type = r, t.lanes = o, t
}

function Sr(e, t, n, r) {
    return e = Nt(7, e, r, t), e.lanes = n, e
}

function Ll(e, t, n, r) {
    return e = Nt(22, e, r, t), e.elementType = Up, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function ja(e, t, n) {
    return e = Nt(6, e, null, t), e.lanes = n, e
}

function Pa(e, t, n) {
    return t = Nt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function mx(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = aa(0), this.expirationTimes = aa(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = aa(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null
}

function $c(e, t, n, r, s, o, i, l, a) {
    return e = new mx(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Nt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Ec(o), e
}

function gx(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: zr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function Om(e) {
    if (!e) return nr;
    e = e._reactInternals;
    e: {
        if (_r(e) !== e || e.tag !== 1) throw Error(F(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (at(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(F(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (at(n)) return Oh(e, n, t)
    }
    return t
}

function Fm(e, t, n, r, s, o, i, l, a) {
    return e = $c(n, r, !0, e, s, o, i, l, a), e.context = Om(null), n = e.current, r = Ze(), s = Zn(n), o = gn(r, s), o.callback = t ? ? null, qn(n, o, s), e.current.lanes = s, Bo(e, s, r), ut(e, r), e
}

function Dl(e, t, n, r) {
    var s = t.current,
        o = Ze(),
        i = Zn(s);
    return n = Om(n), t.context === null ? t.context = n : t.pendingContext = n, t = gn(o, i), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = qn(s, t, i), e !== null && (It(e, s, i, o), Ai(e, s, i)), i
}

function pl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Sf(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function Vc(e, t) {
    Sf(e, t), (e = e.alternate) && Sf(e, t)
}

function vx() {
    return null
}
var Mm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function Uc(e) {
    this._internalRoot = e
}
Il.prototype.render = Uc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(F(409));
    Dl(e, t, null, null)
};
Il.prototype.unmount = Uc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        jr(function() {
            Dl(null, e, null, null)
        }), t[yn] = null
    }
};

function Il(e) {
    this._internalRoot = e
}
Il.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = fh();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Fn.length && t !== 0 && t < Fn[n].priority; n++);
        Fn.splice(n, 0, e), n === 0 && hh(e)
    }
};

function Bc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function Ef() {}

function yx(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var o = r;
            r = function() {
                var c = pl(i);
                o.call(c)
            }
        }
        var i = Fm(t, r, e, 0, null, !1, !1, "", Ef);
        return e._reactRootContainer = i, e[yn] = i.current, No(e.nodeType === 8 ? e.parentNode : e), jr(), i
    }
    for (; s = e.lastChild;) e.removeChild(s);
    if (typeof r == "function") {
        var l = r;
        r = function() {
            var c = pl(a);
            l.call(c)
        }
    }
    var a = $c(e, 0, !1, null, null, !1, !1, "", Ef);
    return e._reactRootContainer = a, e[yn] = a.current, No(e.nodeType === 8 ? e.parentNode : e), jr(function() {
        Dl(t, a, n, r)
    }), a
}

function $l(e, t, n, r, s) {
    var o = n._reactRootContainer;
    if (o) {
        var i = o;
        if (typeof s == "function") {
            var l = s;
            s = function() {
                var a = pl(i);
                l.call(a)
            }
        }
        Dl(t, i, e, s)
    } else i = yx(n, t, e, s, r);
    return pl(i)
}
ch = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = qs(t.pendingLanes);
                n !== 0 && (ac(t, n | 1), ut(t, je()), !(ie & 6) && (Ss = je() + 500, ur()))
            }
            break;
        case 13:
            jr(function() {
                var r = xn(e, 1);
                if (r !== null) {
                    var s = Ze();
                    It(r, e, 1, s)
                }
            }), Vc(e, 1)
    }
};
uc = function(e) {
    if (e.tag === 13) {
        var t = xn(e, 134217728);
        if (t !== null) {
            var n = Ze();
            It(t, e, 134217728, n)
        }
        Vc(e, 134217728)
    }
};
dh = function(e) {
    if (e.tag === 13) {
        var t = Zn(e),
            n = xn(e, t);
        if (n !== null) {
            var r = Ze();
            It(n, e, t, r)
        }
        Vc(e, t)
    }
};
fh = function() {
    return ae
};
ph = function(e, t) {
    var n = ae;
    try {
        return ae = e, t()
    } finally {
        ae = n
    }
};
eu = function(e, t, n) {
    switch (t) {
        case "input":
            if (Ka(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var s = Rl(r);
                        if (!s) throw Error(F(90));
                        Wp(r), Ka(r, s)
                    }
                }
            }
            break;
        case "textarea":
            Qp(e, n);
            break;
        case "select":
            t = n.value, t != null && Xr(e, !!n.multiple, t, !1)
    }
};
Jp = Lc;
eh = jr;
var xx = {
        usingClientEntryPoint: !1,
        Events: [Ho, Wr, Rl, Xp, Zp, Lc]
    },
    Bs = {
        findFiberByHostInstance: pr,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    wx = {
        bundleType: Bs.bundleType,
        version: Bs.version,
        rendererPackageName: Bs.rendererPackageName,
        rendererConfig: Bs.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: En.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = rh(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: Bs.findFiberByHostInstance || vx,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!yi.isDisabled && yi.supportsFiber) try {
        kl = yi.inject(wx), tn = yi
    } catch {}
}
yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = xx;
yt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Bc(t)) throw Error(F(200));
    return gx(e, t, null, n)
};
yt.createRoot = function(e, t) {
    if (!Bc(e)) throw Error(F(299));
    var n = !1,
        r = "",
        s = Mm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = $c(e, 1, !1, null, null, n, !1, r, s), e[yn] = t.current, No(e.nodeType === 8 ? e.parentNode : e), new Uc(t)
};
yt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(F(188)) : (e = Object.keys(e).join(","), Error(F(268, e)));
    return e = rh(t), e = e === null ? null : e.stateNode, e
};
yt.flushSync = function(e) {
    return jr(e)
};
yt.hydrate = function(e, t, n) {
    if (!zl(t)) throw Error(F(200));
    return $l(null, e, t, !0, n)
};
yt.hydrateRoot = function(e, t, n) {
    if (!Bc(e)) throw Error(F(405));
    var r = n != null && n.hydratedSources || null,
        s = !1,
        o = "",
        i = Mm;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Fm(t, null, e, 1, n ? ? null, s, !1, o, i), e[yn] = t.current, No(e), r)
        for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new Il(t)
};
yt.render = function(e, t, n) {
    if (!zl(t)) throw Error(F(200));
    return $l(null, e, t, !1, n)
};
yt.unmountComponentAtNode = function(e) {
    if (!zl(e)) throw Error(F(40));
    return e._reactRootContainer ? (jr(function() {
        $l(null, null, e, !1, function() {
            e._reactRootContainer = null, e[yn] = null
        })
    }), !0) : !1
};
yt.unstable_batchedUpdates = Lc;
yt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!zl(n)) throw Error(F(200));
    if (e == null || e._reactInternals === void 0) throw Error(F(38));
    return $l(e, t, n, !1, r)
};
yt.version = "18.3.1-next-f1338f8080-20240426";

function Lm() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lm)
    } catch (e) {
        console.error(e)
    }
}
Lm(), Lp.exports = yt;
var Ko = Lp.exports;
const Dm = Cp(Ko);
var Im, Cf = Ko;
Im = Cf.createRoot, Cf.hydrateRoot;
const bx = 1,
    Sx = 1e6;
let Ta = 0;

function Ex() {
    return Ta = (Ta + 1) % Number.MAX_SAFE_INTEGER, Ta.toString()
}
const Ra = new Map,
    Nf = e => {
        if (Ra.has(e)) return;
        const t = setTimeout(() => {
            Ra.delete(e), fo({
                type: "REMOVE_TOAST",
                toastId: e
            })
        }, Sx);
        Ra.set(e, t)
    },
    Cx = (e, t) => {
        switch (t.type) {
            case "ADD_TOAST":
                return { ...e,
                    toasts: [t.toast, ...e.toasts].slice(0, bx)
                };
            case "UPDATE_TOAST":
                return { ...e,
                    toasts: e.toasts.map(n => n.id === t.toast.id ? { ...n,
                        ...t.toast
                    } : n)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: n
                    } = t;
                    return n ? Nf(n) : e.toasts.forEach(r => {
                        Nf(r.id)
                    }),
                    { ...e,
                        toasts: e.toasts.map(r => r.id === n || n === void 0 ? { ...r,
                            open: !1
                        } : r)
                    }
                }
            case "REMOVE_TOAST":
                return t.toastId === void 0 ? { ...e,
                    toasts: []
                } : { ...e,
                    toasts: e.toasts.filter(n => n.id !== t.toastId)
                }
        }
    },
    zi = [];
let $i = {
    toasts: []
};

function fo(e) {
    $i = Cx($i, e), zi.forEach(t => {
        t($i)
    })
}

function Nx({ ...e
}) {
    const t = Ex(),
        n = s => fo({
            type: "UPDATE_TOAST",
            toast: { ...s,
                id: t
            }
        }),
        r = () => fo({
            type: "DISMISS_TOAST",
            toastId: t
        });
    return fo({
        type: "ADD_TOAST",
        toast: { ...e,
            id: t,
            open: !0,
            onOpenChange: s => {
                s || r()
            }
        }
    }), {
        id: t,
        dismiss: r,
        update: n
    }
}

function kx() {
    const [e, t] = x.useState($i);
    return x.useEffect(() => (zi.push(t), () => {
        const n = zi.indexOf(t);
        n > -1 && zi.splice(n, 1)
    }), [e]), { ...e,
        toast: Nx,
        dismiss: n => fo({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}

function Fe(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(s) {
        if (e == null || e(s), n === !1 || !s.defaultPrevented) return t == null ? void 0 : t(s)
    }
}

function jx(e, t) {
    typeof e == "function" ? e(t) : e != null && (e.current = t)
}

function zm(...e) {
    return t => e.forEach(n => jx(n, t))
}

function $t(...e) {
    return x.useCallback(zm(...e), e)
}

function Px(e, t = []) {
    let n = [];

    function r(o, i) {
        const l = x.createContext(i),
            a = n.length;
        n = [...n, i];

        function c(f) {
            const {
                scope: d,
                children: y,
                ...w
            } = f, v = (d == null ? void 0 : d[e][a]) || l, b = x.useMemo(() => w, Object.values(w));
            return u.jsx(v.Provider, {
                value: b,
                children: y
            })
        }

        function p(f, d) {
            const y = (d == null ? void 0 : d[e][a]) || l,
                w = x.useContext(y);
            if (w) return w;
            if (i !== void 0) return i;
            throw new Error(`\`${f}\` must be used within \`${o}\``)
        }
        return c.displayName = o + "Provider", [c, p]
    }
    const s = () => {
        const o = n.map(i => x.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || o;
            return x.useMemo(() => ({
                [`__scope${e}`]: { ...l,
                    [e]: a
                }
            }), [l, a])
        }
    };
    return s.scopeName = e, [r, Tx(s, ...t)]
}

function Tx(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const r = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(o) {
            const i = r.reduce((l, {
                useScope: a,
                scopeName: c
            }) => {
                const f = a(o)[`__scope${c}`];
                return { ...l,
                    ...f
                }
            }, {});
            return x.useMemo(() => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    };
    return n.scopeName = t.scopeName, n
}
var Es = x.forwardRef((e, t) => {
    const {
        children: n,
        ...r
    } = e, s = x.Children.toArray(n), o = s.find(Rx);
    if (o) {
        const i = o.props.children,
            l = s.map(a => a === o ? x.Children.count(i) > 1 ? x.Children.only(null) : x.isValidElement(i) ? i.props.children : null : a);
        return u.jsx(Ou, { ...r,
            ref: t,
            children: x.isValidElement(i) ? x.cloneElement(i, void 0, l) : null
        })
    }
    return u.jsx(Ou, { ...r,
        ref: t,
        children: n
    })
});
Es.displayName = "Slot";
var Ou = x.forwardRef((e, t) => {
    const {
        children: n,
        ...r
    } = e;
    if (x.isValidElement(n)) {
        const s = Ax(n);
        return x.cloneElement(n, { ..._x(r, n.props),
            ref: t ? zm(t, s) : s
        })
    }
    return x.Children.count(n) > 1 ? x.Children.only(null) : null
});
Ou.displayName = "SlotClone";
var $m = ({
    children: e
}) => u.jsx(u.Fragment, {
    children: e
});

function Rx(e) {
    return x.isValidElement(e) && e.type === $m
}

function _x(e, t) {
    const n = { ...t
    };
    for (const r in t) {
        const s = e[r],
            o = t[r];
        /^on[A-Z]/.test(r) ? s && o ? n[r] = (...l) => {
            o(...l), s(...l)
        } : s && (n[r] = s) : r === "style" ? n[r] = { ...s,
            ...o
        } : r === "className" && (n[r] = [s, o].filter(Boolean).join(" "))
    }
    return { ...e,
        ...n
    }
}

function Ax(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function Ox(e) {
    const t = e + "CollectionProvider",
        [n, r] = Px(t),
        [s, o] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        i = y => {
            const {
                scope: w,
                children: v
            } = y, b = A.useRef(null), m = A.useRef(new Map).current;
            return u.jsx(s, {
                scope: w,
                itemMap: m,
                collectionRef: b,
                children: v
            })
        };
    i.displayName = t;
    const l = e + "CollectionSlot",
        a = A.forwardRef((y, w) => {
            const {
                scope: v,
                children: b
            } = y, m = o(l, v), h = $t(w, m.collectionRef);
            return u.jsx(Es, {
                ref: h,
                children: b
            })
        });
    a.displayName = l;
    const c = e + "CollectionItemSlot",
        p = "data-radix-collection-item",
        f = A.forwardRef((y, w) => {
            const {
                scope: v,
                children: b,
                ...m
            } = y, h = A.useRef(null), g = $t(w, h), E = o(c, v);
            return A.useEffect(() => (E.itemMap.set(h, {
                ref: h,
                ...m
            }), () => void E.itemMap.delete(h))), u.jsx(Es, {
                [p]: "",
                ref: g,
                children: b
            })
        });
    f.displayName = c;

    function d(y) {
        const w = o(e + "CollectionConsumer", y);
        return A.useCallback(() => {
            const b = w.collectionRef.current;
            if (!b) return [];
            const m = Array.from(b.querySelectorAll(`[${p}]`));
            return Array.from(w.itemMap.values()).sort((E, C) => m.indexOf(E.ref.current) - m.indexOf(C.ref.current))
        }, [w.collectionRef, w.itemMap])
    }
    return [{
        Provider: i,
        Slot: a,
        ItemSlot: f
    }, d, r]
}

function Vm(e, t = []) {
    let n = [];

    function r(o, i) {
        const l = x.createContext(i),
            a = n.length;
        n = [...n, i];
        const c = f => {
            var m;
            const {
                scope: d,
                children: y,
                ...w
            } = f, v = ((m = d == null ? void 0 : d[e]) == null ? void 0 : m[a]) || l, b = x.useMemo(() => w, Object.values(w));
            return u.jsx(v.Provider, {
                value: b,
                children: y
            })
        };
        c.displayName = o + "Provider";

        function p(f, d) {
            var v;
            const y = ((v = d == null ? void 0 : d[e]) == null ? void 0 : v[a]) || l,
                w = x.useContext(y);
            if (w) return w;
            if (i !== void 0) return i;
            throw new Error(`\`${f}\` must be used within \`${o}\``)
        }
        return [c, p]
    }
    const s = () => {
        const o = n.map(i => x.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || o;
            return x.useMemo(() => ({
                [`__scope${e}`]: { ...l,
                    [e]: a
                }
            }), [l, a])
        }
    };
    return s.scopeName = e, [r, Fx(s, ...t)]
}

function Fx(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const r = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(o) {
            const i = r.reduce((l, {
                useScope: a,
                scopeName: c
            }) => {
                const f = a(o)[`__scope${c}`];
                return { ...l,
                    ...f
                }
            }, {});
            return x.useMemo(() => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    };
    return n.scopeName = t.scopeName, n
}
var Mx = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "span", "svg", "ul"],
    tt = Mx.reduce((e, t) => {
        const n = x.forwardRef((r, s) => {
            const {
                asChild: o,
                ...i
            } = r, l = o ? Es : t;
            return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), u.jsx(l, { ...i,
                ref: s
            })
        });
        return n.displayName = `Primitive.${t}`, { ...e,
            [t]: n
        }
    }, {});

function Um(e, t) {
    e && Ko.flushSync(() => e.dispatchEvent(t))
}

function rn(e) {
    const t = x.useRef(e);
    return x.useEffect(() => {
        t.current = e
    }), x.useMemo(() => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }, [])
}

function Lx(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = rn(e);
    x.useEffect(() => {
        const r = s => {
            s.key === "Escape" && n(s)
        };
        return t.addEventListener("keydown", r, {
            capture: !0
        }), () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }, [n, t])
}
var Dx = "DismissableLayer",
    Fu = "dismissableLayer.update",
    Ix = "dismissableLayer.pointerDownOutside",
    zx = "dismissableLayer.focusOutside",
    kf, Bm = x.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    Wc = x.forwardRef((e, t) => {
        const {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: r,
            onPointerDownOutside: s,
            onFocusOutside: o,
            onInteractOutside: i,
            onDismiss: l,
            ...a
        } = e, c = x.useContext(Bm), [p, f] = x.useState(null), d = (p == null ? void 0 : p.ownerDocument) ? ? (globalThis == null ? void 0 : globalThis.document), [, y] = x.useState({}), w = $t(t, T => f(T)), v = Array.from(c.layers), [b] = [...c.layersWithOutsidePointerEventsDisabled].slice(-1), m = v.indexOf(b), h = p ? v.indexOf(p) : -1, g = c.layersWithOutsidePointerEventsDisabled.size > 0, E = h >= m, C = Vx(T => {
            const R = T.target,
                B = [...c.branches].some(I => I.contains(R));
            !E || B || (s == null || s(T), i == null || i(T), T.defaultPrevented || l == null || l())
        }, d), j = Ux(T => {
            const R = T.target;
            [...c.branches].some(I => I.contains(R)) || (o == null || o(T), i == null || i(T), T.defaultPrevented || l == null || l())
        }, d);
        return Lx(T => {
            h === c.layers.size - 1 && (r == null || r(T), !T.defaultPrevented && l && (T.preventDefault(), l()))
        }, d), x.useEffect(() => {
            if (p) return n && (c.layersWithOutsidePointerEventsDisabled.size === 0 && (kf = d.body.style.pointerEvents, d.body.style.pointerEvents = "none"), c.layersWithOutsidePointerEventsDisabled.add(p)), c.layers.add(p), jf(), () => {
                n && c.layersWithOutsidePointerEventsDisabled.size === 1 && (d.body.style.pointerEvents = kf)
            }
        }, [p, d, n, c]), x.useEffect(() => () => {
            p && (c.layers.delete(p), c.layersWithOutsidePointerEventsDisabled.delete(p), jf())
        }, [p, c]), x.useEffect(() => {
            const T = () => y({});
            return document.addEventListener(Fu, T), () => document.removeEventListener(Fu, T)
        }, []), u.jsx(tt.div, { ...a,
            ref: w,
            style: {
                pointerEvents: g ? E ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: Fe(e.onFocusCapture, j.onFocusCapture),
            onBlurCapture: Fe(e.onBlurCapture, j.onBlurCapture),
            onPointerDownCapture: Fe(e.onPointerDownCapture, C.onPointerDownCapture)
        })
    });
Wc.displayName = Dx;
var $x = "DismissableLayerBranch",
    Wm = x.forwardRef((e, t) => {
        const n = x.useContext(Bm),
            r = x.useRef(null),
            s = $t(t, r);
        return x.useEffect(() => {
            const o = r.current;
            if (o) return n.branches.add(o), () => {
                n.branches.delete(o)
            }
        }, [n.branches]), u.jsx(tt.div, { ...e,
            ref: s
        })
    });
Wm.displayName = $x;

function Vx(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = rn(e),
        r = x.useRef(!1),
        s = x.useRef(() => {});
    return x.useEffect(() => {
        const o = l => {
                if (l.target && !r.current) {
                    let a = function() {
                        Hm(Ix, n, c, {
                            discrete: !0
                        })
                    };
                    const c = {
                        originalEvent: l
                    };
                    l.pointerType === "touch" ? (t.removeEventListener("click", s.current), s.current = a, t.addEventListener("click", s.current, {
                        once: !0
                    })) : a()
                } else t.removeEventListener("click", s.current);
                r.current = !1
            },
            i = window.setTimeout(() => {
                t.addEventListener("pointerdown", o)
            }, 0);
        return () => {
            window.clearTimeout(i), t.removeEventListener("pointerdown", o), t.removeEventListener("click", s.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => r.current = !0
    }
}

function Ux(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = rn(e),
        r = x.useRef(!1);
    return x.useEffect(() => {
        const s = o => {
            o.target && !r.current && Hm(zx, n, {
                originalEvent: o
            }, {
                discrete: !1
            })
        };
        return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s)
    }, [t, n]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function jf() {
    const e = new CustomEvent(Fu);
    document.dispatchEvent(e)
}

function Hm(e, t, n, {
    discrete: r
}) {
    const s = n.originalEvent.target,
        o = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && s.addEventListener(e, t, {
        once: !0
    }), r ? Um(s, o) : s.dispatchEvent(o)
}
var Bx = Wc,
    Wx = Wm,
    Pr = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {},
    Hx = "Portal",
    Qm = x.forwardRef((e, t) => {
        var l;
        const {
            container: n,
            ...r
        } = e, [s, o] = x.useState(!1);
        Pr(() => o(!0), []);
        const i = n || s && ((l = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : l.body);
        return i ? Dm.createPortal(u.jsx(tt.div, { ...r,
            ref: t
        }), i) : null
    });
Qm.displayName = Hx;

function Qx(e, t) {
    return x.useReducer((n, r) => t[n][r] ? ? n, e)
}
var Hc = e => {
    const {
        present: t,
        children: n
    } = e, r = Kx(t), s = typeof n == "function" ? n({
        present: r.isPresent
    }) : x.Children.only(n), o = $t(r.ref, Gx(s));
    return typeof n == "function" || r.isPresent ? x.cloneElement(s, {
        ref: o
    }) : null
};
Hc.displayName = "Presence";

function Kx(e) {
    const [t, n] = x.useState(), r = x.useRef({}), s = x.useRef(e), o = x.useRef("none"), i = e ? "mounted" : "unmounted", [l, a] = Qx(i, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return x.useEffect(() => {
        const c = xi(r.current);
        o.current = l === "mounted" ? c : "none"
    }, [l]), Pr(() => {
        const c = r.current,
            p = s.current;
        if (p !== e) {
            const d = o.current,
                y = xi(c);
            e ? a("MOUNT") : y === "none" || (c == null ? void 0 : c.display) === "none" ? a("UNMOUNT") : a(p && d !== y ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e
        }
    }, [e, a]), Pr(() => {
        if (t) {
            let c;
            const p = t.ownerDocument.defaultView ? ? window,
                f = y => {
                    const v = xi(r.current).includes(y.animationName);
                    if (y.target === t && v && (a("ANIMATION_END"), !s.current)) {
                        const b = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", c = p.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = b)
                        })
                    }
                },
                d = y => {
                    y.target === t && (o.current = xi(r.current))
                };
            return t.addEventListener("animationstart", d), t.addEventListener("animationcancel", f), t.addEventListener("animationend", f), () => {
                p.clearTimeout(c), t.removeEventListener("animationstart", d), t.removeEventListener("animationcancel", f), t.removeEventListener("animationend", f)
            }
        } else a("ANIMATION_END")
    }, [t, a]), {
        isPresent: ["mounted", "unmountSuspended"].includes(l),
        ref: x.useCallback(c => {
            c && (r.current = getComputedStyle(c)), n(c)
        }, [])
    }
}

function xi(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}

function Gx(e) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function Yx({
    prop: e,
    defaultProp: t,
    onChange: n = () => {}
}) {
    const [r, s] = qx({
        defaultProp: t,
        onChange: n
    }), o = e !== void 0, i = o ? e : r, l = rn(n), a = x.useCallback(c => {
        if (o) {
            const f = typeof c == "function" ? c(e) : c;
            f !== e && l(f)
        } else s(c)
    }, [o, e, s, l]);
    return [i, a]
}

function qx({
    defaultProp: e,
    onChange: t
}) {
    const n = x.useState(e),
        [r] = n,
        s = x.useRef(r),
        o = rn(t);
    return x.useEffect(() => {
        s.current !== r && (o(r), s.current = r)
    }, [r, s, o]), n
}
var Xx = "VisuallyHidden",
    Vl = x.forwardRef((e, t) => u.jsx(tt.span, { ...e,
        ref: t,
        style: {
            position: "absolute",
            border: 0,
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            wordWrap: "normal",
            ...e.style
        }
    }));
Vl.displayName = Xx;
var Zx = Vl,
    Qc = "ToastProvider",
    [Kc, Jx, e1] = Ox("Toast"),
    [Km, kC] = Vm("Toast", [e1]),
    [t1, Ul] = Km(Qc),
    Gm = e => {
        const {
            __scopeToast: t,
            label: n = "Notification",
            duration: r = 5e3,
            swipeDirection: s = "right",
            swipeThreshold: o = 50,
            children: i
        } = e, [l, a] = x.useState(null), [c, p] = x.useState(0), f = x.useRef(!1), d = x.useRef(!1);
        return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${Qc}\`. Expected non-empty \`string\`.`), u.jsx(Kc.Provider, {
            scope: t,
            children: u.jsx(t1, {
                scope: t,
                label: n,
                duration: r,
                swipeDirection: s,
                swipeThreshold: o,
                toastCount: c,
                viewport: l,
                onViewportChange: a,
                onToastAdd: x.useCallback(() => p(y => y + 1), []),
                onToastRemove: x.useCallback(() => p(y => y - 1), []),
                isFocusedToastEscapeKeyDownRef: f,
                isClosePausedRef: d,
                children: i
            })
        })
    };
Gm.displayName = Qc;
var Ym = "ToastViewport",
    n1 = ["F8"],
    Mu = "toast.viewportPause",
    Lu = "toast.viewportResume",
    qm = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            hotkey: r = n1,
            label: s = "Notifications ({hotkey})",
            ...o
        } = e, i = Ul(Ym, n), l = Jx(n), a = x.useRef(null), c = x.useRef(null), p = x.useRef(null), f = x.useRef(null), d = $t(t, f, i.onViewportChange), y = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), w = i.toastCount > 0;
        x.useEffect(() => {
            const b = m => {
                var g;
                r.length !== 0 && r.every(E => m[E] || m.code === E) && ((g = f.current) == null || g.focus())
            };
            return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b)
        }, [r]), x.useEffect(() => {
            const b = a.current,
                m = f.current;
            if (w && b && m) {
                const h = () => {
                        if (!i.isClosePausedRef.current) {
                            const j = new CustomEvent(Mu);
                            m.dispatchEvent(j), i.isClosePausedRef.current = !0
                        }
                    },
                    g = () => {
                        if (i.isClosePausedRef.current) {
                            const j = new CustomEvent(Lu);
                            m.dispatchEvent(j), i.isClosePausedRef.current = !1
                        }
                    },
                    E = j => {
                        !b.contains(j.relatedTarget) && g()
                    },
                    C = () => {
                        b.contains(document.activeElement) || g()
                    };
                return b.addEventListener("focusin", h), b.addEventListener("focusout", E), b.addEventListener("pointermove", h), b.addEventListener("pointerleave", C), window.addEventListener("blur", h), window.addEventListener("focus", g), () => {
                    b.removeEventListener("focusin", h), b.removeEventListener("focusout", E), b.removeEventListener("pointermove", h), b.removeEventListener("pointerleave", C), window.removeEventListener("blur", h), window.removeEventListener("focus", g)
                }
            }
        }, [w, i.isClosePausedRef]);
        const v = x.useCallback(({
            tabbingDirection: b
        }) => {
            const h = l().map(g => {
                const E = g.ref.current,
                    C = [E, ...m1(E)];
                return b === "forwards" ? C : C.reverse()
            });
            return (b === "forwards" ? h.reverse() : h).flat()
        }, [l]);
        return x.useEffect(() => {
            const b = f.current;
            if (b) {
                const m = h => {
                    var C, j, T;
                    const g = h.altKey || h.ctrlKey || h.metaKey;
                    if (h.key === "Tab" && !g) {
                        const R = document.activeElement,
                            B = h.shiftKey;
                        if (h.target === b && B) {
                            (C = c.current) == null || C.focus();
                            return
                        }
                        const O = v({
                                tabbingDirection: B ? "backwards" : "forwards"
                            }),
                            U = O.findIndex(L => L === R);
                        _a(O.slice(U + 1)) ? h.preventDefault() : B ? (j = c.current) == null || j.focus() : (T = p.current) == null || T.focus()
                    }
                };
                return b.addEventListener("keydown", m), () => b.removeEventListener("keydown", m)
            }
        }, [l, v]), u.jsxs(Wx, {
            ref: a,
            role: "region",
            "aria-label": s.replace("{hotkey}", y),
            tabIndex: -1,
            style: {
                pointerEvents: w ? void 0 : "none"
            },
            children: [w && u.jsx(Du, {
                ref: c,
                onFocusFromOutsideViewport: () => {
                    const b = v({
                        tabbingDirection: "forwards"
                    });
                    _a(b)
                }
            }), u.jsx(Kc.Slot, {
                scope: n,
                children: u.jsx(tt.ol, {
                    tabIndex: -1,
                    ...o,
                    ref: d
                })
            }), w && u.jsx(Du, {
                ref: p,
                onFocusFromOutsideViewport: () => {
                    const b = v({
                        tabbingDirection: "backwards"
                    });
                    _a(b)
                }
            })]
        })
    });
qm.displayName = Ym;
var Xm = "ToastFocusProxy",
    Du = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            onFocusFromOutsideViewport: r,
            ...s
        } = e, o = Ul(Xm, n);
        return u.jsx(Vl, {
            "aria-hidden": !0,
            tabIndex: 0,
            ...s,
            ref: t,
            style: {
                position: "fixed"
            },
            onFocus: i => {
                var c;
                const l = i.relatedTarget;
                !((c = o.viewport) != null && c.contains(l)) && r()
            }
        })
    });
Du.displayName = Xm;
var Bl = "Toast",
    r1 = "toast.swipeStart",
    s1 = "toast.swipeMove",
    o1 = "toast.swipeCancel",
    i1 = "toast.swipeEnd",
    Zm = x.forwardRef((e, t) => {
        const {
            forceMount: n,
            open: r,
            defaultOpen: s,
            onOpenChange: o,
            ...i
        } = e, [l = !0, a] = Yx({
            prop: r,
            defaultProp: s,
            onChange: o
        });
        return u.jsx(Hc, {
            present: n || l,
            children: u.jsx(u1, {
                open: l,
                ...i,
                ref: t,
                onClose: () => a(!1),
                onPause: rn(e.onPause),
                onResume: rn(e.onResume),
                onSwipeStart: Fe(e.onSwipeStart, c => {
                    c.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: Fe(e.onSwipeMove, c => {
                    const {
                        x: p,
                        y: f
                    } = c.detail.delta;
                    c.currentTarget.setAttribute("data-swipe", "move"), c.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${p}px`), c.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`)
                }),
                onSwipeCancel: Fe(e.onSwipeCancel, c => {
                    c.currentTarget.setAttribute("data-swipe", "cancel"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), c.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: Fe(e.onSwipeEnd, c => {
                    const {
                        x: p,
                        y: f
                    } = c.detail.delta;
                    c.currentTarget.setAttribute("data-swipe", "end"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), c.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${p}px`), c.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`), a(!1)
                })
            })
        })
    });
Zm.displayName = Bl;
var [l1, a1] = Km(Bl, {
    onClose() {}
}), u1 = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: s,
        open: o,
        onClose: i,
        onEscapeKeyDown: l,
        onPause: a,
        onResume: c,
        onSwipeStart: p,
        onSwipeMove: f,
        onSwipeCancel: d,
        onSwipeEnd: y,
        ...w
    } = e, v = Ul(Bl, n), [b, m] = x.useState(null), h = $t(t, L => m(L)), g = x.useRef(null), E = x.useRef(null), C = s || v.duration, j = x.useRef(0), T = x.useRef(C), R = x.useRef(0), {
        onToastAdd: B,
        onToastRemove: I
    } = v, X = rn(() => {
        var G;
        (b == null ? void 0 : b.contains(document.activeElement)) && ((G = v.viewport) == null || G.focus()), i()
    }), O = x.useCallback(L => {
        !L || L === 1 / 0 || (window.clearTimeout(R.current), j.current = new Date().getTime(), R.current = window.setTimeout(X, L))
    }, [X]);
    x.useEffect(() => {
        const L = v.viewport;
        if (L) {
            const G = () => {
                    O(T.current), c == null || c()
                },
                K = () => {
                    const Z = new Date().getTime() - j.current;
                    T.current = T.current - Z, window.clearTimeout(R.current), a == null || a()
                };
            return L.addEventListener(Mu, K), L.addEventListener(Lu, G), () => {
                L.removeEventListener(Mu, K), L.removeEventListener(Lu, G)
            }
        }
    }, [v.viewport, C, a, c, O]), x.useEffect(() => {
        o && !v.isClosePausedRef.current && O(C)
    }, [o, C, v.isClosePausedRef, O]), x.useEffect(() => (B(), () => I()), [B, I]);
    const U = x.useMemo(() => b ? og(b) : null, [b]);
    return v.viewport ? u.jsxs(u.Fragment, {
        children: [U && u.jsx(c1, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: U
        }), u.jsx(l1, {
            scope: n,
            onClose: X,
            children: Ko.createPortal(u.jsx(Kc.ItemSlot, {
                scope: n,
                children: u.jsx(Bx, {
                    asChild: !0,
                    onEscapeKeyDown: Fe(l, () => {
                        v.isFocusedToastEscapeKeyDownRef.current || X(), v.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: u.jsx(tt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": o ? "open" : "closed",
                        "data-swipe-direction": v.swipeDirection,
                        ...w,
                        ref: h,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Fe(e.onKeyDown, L => {
                            L.key === "Escape" && (l == null || l(L.nativeEvent), L.nativeEvent.defaultPrevented || (v.isFocusedToastEscapeKeyDownRef.current = !0, X()))
                        }),
                        onPointerDown: Fe(e.onPointerDown, L => {
                            L.button === 0 && (g.current = {
                                x: L.clientX,
                                y: L.clientY
                            })
                        }),
                        onPointerMove: Fe(e.onPointerMove, L => {
                            if (!g.current) return;
                            const G = L.clientX - g.current.x,
                                K = L.clientY - g.current.y,
                                Z = !!E.current,
                                k = ["left", "right"].includes(v.swipeDirection),
                                D = ["left", "up"].includes(v.swipeDirection) ? Math.min : Math.max,
                                Q = k ? D(0, G) : 0,
                                W = k ? 0 : D(0, K),
                                Y = L.pointerType === "touch" ? 10 : 2,
                                re = {
                                    x: Q,
                                    y: W
                                },
                                ce = {
                                    originalEvent: L,
                                    delta: re
                                };
                            Z ? (E.current = re, wi(s1, f, ce, {
                                discrete: !1
                            })) : Pf(re, v.swipeDirection, Y) ? (E.current = re, wi(r1, p, ce, {
                                discrete: !1
                            }), L.target.setPointerCapture(L.pointerId)) : (Math.abs(G) > Y || Math.abs(K) > Y) && (g.current = null)
                        }),
                        onPointerUp: Fe(e.onPointerUp, L => {
                            const G = E.current,
                                K = L.target;
                            if (K.hasPointerCapture(L.pointerId) && K.releasePointerCapture(L.pointerId), E.current = null, g.current = null, G) {
                                const Z = L.currentTarget,
                                    k = {
                                        originalEvent: L,
                                        delta: G
                                    };
                                Pf(G, v.swipeDirection, v.swipeThreshold) ? wi(i1, y, k, {
                                    discrete: !0
                                }) : wi(o1, d, k, {
                                    discrete: !0
                                }), Z.addEventListener("click", D => D.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), v.viewport)
        })]
    }) : null
}), c1 = e => {
    const {
        __scopeToast: t,
        children: n,
        ...r
    } = e, s = Ul(Bl, t), [o, i] = x.useState(!1), [l, a] = x.useState(!1);
    return p1(() => i(!0)), x.useEffect(() => {
        const c = window.setTimeout(() => a(!0), 1e3);
        return () => window.clearTimeout(c)
    }, []), l ? null : u.jsx(Qm, {
        asChild: !0,
        children: u.jsx(Vl, { ...r,
            children: o && u.jsxs(u.Fragment, {
                children: [s.label, " ", n]
            })
        })
    })
}, d1 = "ToastTitle", Jm = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        ...r
    } = e;
    return u.jsx(tt.div, { ...r,
        ref: t
    })
});
Jm.displayName = d1;
var f1 = "ToastDescription",
    eg = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e;
        return u.jsx(tt.div, { ...r,
            ref: t
        })
    });
eg.displayName = f1;
var tg = "ToastAction",
    ng = x.forwardRef((e, t) => {
        const {
            altText: n,
            ...r
        } = e;
        return n.trim() ? u.jsx(sg, {
            altText: n,
            asChild: !0,
            children: u.jsx(Gc, { ...r,
                ref: t
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${tg}\`. Expected non-empty \`string\`.`), null)
    });
ng.displayName = tg;
var rg = "ToastClose",
    Gc = x.forwardRef((e, t) => {
        const {
            __scopeToast: n,
            ...r
        } = e, s = a1(rg, n);
        return u.jsx(sg, {
            asChild: !0,
            children: u.jsx(tt.button, {
                type: "button",
                ...r,
                ref: t,
                onClick: Fe(e.onClick, s.onClose)
            })
        })
    });
Gc.displayName = rg;
var sg = x.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        altText: r,
        ...s
    } = e;
    return u.jsx(tt.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...s,
        ref: t
    })
});

function og(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), h1(r)) {
            const s = r.ariaHidden || r.hidden || r.style.display === "none",
                o = r.dataset.radixToastAnnounceExclude === "";
            if (!s)
                if (o) {
                    const i = r.dataset.radixToastAnnounceAlt;
                    i && t.push(i)
                } else t.push(...og(r))
        }
    }), t
}

function wi(e, t, n, {
    discrete: r
}) {
    const s = n.originalEvent.currentTarget,
        o = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: n
        });
    t && s.addEventListener(e, t, {
        once: !0
    }), r ? Um(s, o) : s.dispatchEvent(o)
}
var Pf = (e, t, n = 0) => {
    const r = Math.abs(e.x),
        s = Math.abs(e.y),
        o = r > s;
    return t === "left" || t === "right" ? o && r > n : !o && s > n
};

function p1(e = () => {}) {
    const t = rn(e);
    Pr(() => {
        let n = 0,
            r = 0;
        return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
            window.cancelAnimationFrame(n), window.cancelAnimationFrame(r)
        }
    }, [t])
}

function h1(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function m1(e) {
    const t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: r => {
                const s = r.tagName === "INPUT" && r.type === "hidden";
                return r.disabled || r.hidden || s ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function _a(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(), document.activeElement !== t))
}
var g1 = Gm,
    ig = qm,
    lg = Zm,
    ag = Jm,
    ug = eg,
    cg = ng,
    dg = Gc;

function fg(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number") r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var s = e.length;
            for (t = 0; t < s; t++) e[t] && (n = fg(e[t])) && (r && (r += " "), r += n)
        } else
            for (n in e) e[n] && (r && (r += " "), r += n);
    return r
}

function pg() {
    for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)(e = arguments[n]) && (t = fg(e)) && (r && (r += " "), r += t);
    return r
}
const Tf = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
    Rf = pg,
    Yc = (e, t) => n => {
        var r;
        if ((t == null ? void 0 : t.variants) == null) return Rf(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
        const {
            variants: s,
            defaultVariants: o
        } = t, i = Object.keys(s).map(c => {
            const p = n == null ? void 0 : n[c],
                f = o == null ? void 0 : o[c];
            if (p === null) return null;
            const d = Tf(p) || Tf(f);
            return s[c][d]
        }), l = n && Object.entries(n).reduce((c, p) => {
            let [f, d] = p;
            return d === void 0 || (c[f] = d), c
        }, {}), a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((c, p) => {
            let {
                class: f,
                className: d,
                ...y
            } = p;
            return Object.entries(y).every(w => {
                let [v, b] = w;
                return Array.isArray(b) ? b.includes({ ...o,
                    ...l
                }[v]) : { ...o,
                    ...l
                }[v] === b
            }) ? [...c, f, d] : c
        }, []);
        return Rf(e, i, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
    };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v1 = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    hg = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var y1 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x1 = x.forwardRef(({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: o,
    iconNode: i,
    ...l
}, a) => x.createElement("svg", {
    ref: a,
    ...y1,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: hg("lucide", s),
    ...l
}, [...i.map(([c, p]) => x.createElement(c, p)), ...Array.isArray(o) ? o : [o]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Se = (e, t) => {
    const n = x.forwardRef(({
        className: r,
        ...s
    }, o) => x.createElement(x1, {
        ref: o,
        iconNode: t,
        className: hg(`lucide-${v1(e)}`, r),
        ...s
    }));
    return n.displayName = `${e}`, n
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mg = Se("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w1 = Se("Award", [
    ["path", {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv"
    }],
    ["circle", {
        cx: "12",
        cy: "8",
        r: "6",
        key: "1vp47v"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b1 = Se("Banknote", [
    ["rect", {
        width: "20",
        height: "12",
        x: "2",
        y: "6",
        rx: "2",
        key: "9lu3g6"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "2",
        key: "1c9p78"
    }],
    ["path", {
        d: "M6 12h.01M18 12h.01",
        key: "113zkx"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S1 = Se("ChartNoAxesColumnIncreasing", [
    ["line", {
        x1: "12",
        x2: "12",
        y1: "20",
        y2: "10",
        key: "1vz5eb"
    }],
    ["line", {
        x1: "18",
        x2: "18",
        y1: "20",
        y2: "4",
        key: "cun8e5"
    }],
    ["line", {
        x1: "6",
        x2: "6",
        y1: "20",
        y2: "16",
        key: "hq0ia6"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bi = Se("CircleCheckBig", [
    ["path", {
        d: "M21.801 10A10 10 0 1 1 17 3.335",
        key: "yps3ct"
    }],
    ["path", {
        d: "m9 11 3 3L22 4",
        key: "1pflzl"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E1 = Se("DollarSign", [
    ["line", {
        x1: "12",
        x2: "12",
        y1: "2",
        y2: "22",
        key: "7eqyqh"
    }],
    ["path", {
        d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
        key: "1b0p4s"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Aa = Se("Download", [
    ["path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
        key: "ih7n3h"
    }],
    ["polyline", {
        points: "7 10 12 15 17 10",
        key: "2ggqvy"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "15",
        y2: "3",
        key: "1vk2je"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C1 = Se("Facebook", [
    ["path", {
        d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
        key: "1jg4f8"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N1 = Se("Instagram", [
    ["rect", {
        width: "20",
        height: "20",
        x: "2",
        y: "2",
        rx: "5",
        ry: "5",
        key: "2e1cvw"
    }],
    ["path", {
        d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
        key: "9exkf1"
    }],
    ["line", {
        x1: "17.5",
        x2: "17.51",
        y1: "6.5",
        y2: "6.5",
        key: "r4j83e"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gg = Se("Mail", [
    ["rect", {
        width: "20",
        height: "16",
        x: "2",
        y: "4",
        rx: "2",
        key: "18n3k1"
    }],
    ["path", {
        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        key: "1ocrg3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vg = Se("MapPin", [
    ["path", {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
    }],
    ["circle", {
        cx: "12",
        cy: "10",
        r: "3",
        key: "ilqhr7"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k1 = Se("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yg = Se("Phone", [
    ["path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j1 = Se("Play", [
    ["polygon", {
        points: "6 3 20 12 6 21 6 3",
        key: "1oa8hb"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P1 = Se("PoundSterling", [
    ["path", {
        d: "M18 7c0-5.333-8-5.333-8 0",
        key: "1prm2n"
    }],
    ["path", {
        d: "M10 7v14",
        key: "18tmcs"
    }],
    ["path", {
        d: "M6 21h12",
        key: "4dkmi1"
    }],
    ["path", {
        d: "M6 13h10",
        key: "ybwr4a"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T1 = Se("Shield", [
    ["path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xg = Se("Smartphone", [
    ["rect", {
        width: "14",
        height: "20",
        x: "5",
        y: "2",
        rx: "2",
        ry: "2",
        key: "1yt0o3"
    }],
    ["path", {
        d: "M12 18h.01",
        key: "mhygvu"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Si = Se("Star", [
    ["path", {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R1 = Se("TrendingUp", [
    ["polyline", {
        points: "22 7 13.5 15.5 8.5 10.5 2 17",
        key: "126l90"
    }],
    ["polyline", {
        points: "16 7 22 7 22 13",
        key: "kwv8wd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _1 = Se("Twitter", [
    ["path", {
        d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
        key: "pff0z6"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wg = Se("Users", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87",
        key: "kshegd"
    }],
    ["path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75",
        key: "1da9ce"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A1 = Se("Wallet", [
    ["path", {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
    }],
    ["path", {
        d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
        key: "xoc0q4"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bg = Se("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    qc = "-",
    O1 = e => {
        const t = M1(e),
            {
                conflictingClassGroups: n,
                conflictingClassGroupModifiers: r
            } = e;
        return {
            getClassGroupId: i => {
                const l = i.split(qc);
                return l[0] === "" && l.length !== 1 && l.shift(), Sg(l, t) || F1(i)
            },
            getConflictingClassGroupIds: (i, l) => {
                const a = n[i] || [];
                return l && r[i] ? [...a, ...r[i]] : a
            }
        }
    },
    Sg = (e, t) => {
        var i;
        if (e.length === 0) return t.classGroupId;
        const n = e[0],
            r = t.nextPart.get(n),
            s = r ? Sg(e.slice(1), r) : void 0;
        if (s) return s;
        if (t.validators.length === 0) return;
        const o = e.join(qc);
        return (i = t.validators.find(({
            validator: l
        }) => l(o))) == null ? void 0 : i.classGroupId
    },
    _f = /^\[(.+)\]$/,
    F1 = e => {
        if (_f.test(e)) {
            const t = _f.exec(e)[1],
                n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
            if (n) return "arbitrary.." + n
        }
    },
    M1 = e => {
        const {
            theme: t,
            prefix: n
        } = e, r = {
            nextPart: new Map,
            validators: []
        };
        return D1(Object.entries(e.classGroups), n).forEach(([o, i]) => {
            Iu(i, r, o, t)
        }), r
    },
    Iu = (e, t, n, r) => {
        e.forEach(s => {
            if (typeof s == "string") {
                const o = s === "" ? t : Af(t, s);
                o.classGroupId = n;
                return
            }
            if (typeof s == "function") {
                if (L1(s)) {
                    Iu(s(r), t, n, r);
                    return
                }
                t.validators.push({
                    validator: s,
                    classGroupId: n
                });
                return
            }
            Object.entries(s).forEach(([o, i]) => {
                Iu(i, Af(t, o), n, r)
            })
        })
    },
    Af = (e, t) => {
        let n = e;
        return t.split(qc).forEach(r => {
            n.nextPart.has(r) || n.nextPart.set(r, {
                nextPart: new Map,
                validators: []
            }), n = n.nextPart.get(r)
        }), n
    },
    L1 = e => e.isThemeGetter,
    D1 = (e, t) => t ? e.map(([n, r]) => {
        const s = r.map(o => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([i, l]) => [t + i, l])) : o);
        return [n, s]
    }) : e,
    I1 = e => {
        if (e < 1) return {
            get: () => {},
            set: () => {}
        };
        let t = 0,
            n = new Map,
            r = new Map;
        const s = (o, i) => {
            n.set(o, i), t++, t > e && (t = 0, r = n, n = new Map)
        };
        return {
            get(o) {
                let i = n.get(o);
                if (i !== void 0) return i;
                if ((i = r.get(o)) !== void 0) return s(o, i), i
            },
            set(o, i) {
                n.has(o) ? n.set(o, i) : s(o, i)
            }
        }
    },
    Eg = "!",
    z1 = e => {
        const {
            separator: t,
            experimentalParseClassName: n
        } = e, r = t.length === 1, s = t[0], o = t.length, i = l => {
            const a = [];
            let c = 0,
                p = 0,
                f;
            for (let b = 0; b < l.length; b++) {
                let m = l[b];
                if (c === 0) {
                    if (m === s && (r || l.slice(b, b + o) === t)) {
                        a.push(l.slice(p, b)), p = b + o;
                        continue
                    }
                    if (m === "/") {
                        f = b;
                        continue
                    }
                }
                m === "[" ? c++ : m === "]" && c--
            }
            const d = a.length === 0 ? l : l.substring(p),
                y = d.startsWith(Eg),
                w = y ? d.substring(1) : d,
                v = f && f > p ? f - p : void 0;
            return {
                modifiers: a,
                hasImportantModifier: y,
                baseClassName: w,
                maybePostfixModifierPosition: v
            }
        };
        return n ? l => n({
            className: l,
            parseClassName: i
        }) : i
    },
    $1 = e => {
        if (e.length <= 1) return e;
        const t = [];
        let n = [];
        return e.forEach(r => {
            r[0] === "[" ? (t.push(...n.sort(), r), n = []) : n.push(r)
        }), t.push(...n.sort()), t
    },
    V1 = e => ({
        cache: I1(e.cacheSize),
        parseClassName: z1(e),
        ...O1(e)
    }),
    U1 = /\s+/,
    B1 = (e, t) => {
        const {
            parseClassName: n,
            getClassGroupId: r,
            getConflictingClassGroupIds: s
        } = t, o = [], i = e.trim().split(U1);
        let l = "";
        for (let a = i.length - 1; a >= 0; a -= 1) {
            const c = i[a],
                {
                    modifiers: p,
                    hasImportantModifier: f,
                    baseClassName: d,
                    maybePostfixModifierPosition: y
                } = n(c);
            let w = !!y,
                v = r(w ? d.substring(0, y) : d);
            if (!v) {
                if (!w) {
                    l = c + (l.length > 0 ? " " + l : l);
                    continue
                }
                if (v = r(d), !v) {
                    l = c + (l.length > 0 ? " " + l : l);
                    continue
                }
                w = !1
            }
            const b = $1(p).join(":"),
                m = f ? b + Eg : b,
                h = m + v;
            if (o.includes(h)) continue;
            o.push(h);
            const g = s(v, w);
            for (let E = 0; E < g.length; ++E) {
                const C = g[E];
                o.push(m + C)
            }
            l = c + (l.length > 0 ? " " + l : l)
        }
        return l
    };

function W1() {
    let e = 0,
        t, n, r = "";
    for (; e < arguments.length;)(t = arguments[e++]) && (n = Cg(t)) && (r && (r += " "), r += n);
    return r
}
const Cg = e => {
    if (typeof e == "string") return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++) e[r] && (t = Cg(e[r])) && (n && (n += " "), n += t);
    return n
};

function H1(e, ...t) {
    let n, r, s, o = i;

    function i(a) {
        const c = t.reduce((p, f) => f(p), e());
        return n = V1(c), r = n.cache.get, s = n.cache.set, o = l, l(a)
    }

    function l(a) {
        const c = r(a);
        if (c) return c;
        const p = B1(a, n);
        return s(a, p), p
    }
    return function() {
        return o(W1.apply(null, arguments))
    }
}
const me = e => {
        const t = n => n[e] || [];
        return t.isThemeGetter = !0, t
    },
    Ng = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    Q1 = /^\d+\/\d+$/,
    K1 = new Set(["px", "full", "screen"]),
    G1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    Y1 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    q1 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    X1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    Z1 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    an = e => rs(e) || K1.has(e) || Q1.test(e),
    Tn = e => Ts(e, "length", iw),
    rs = e => !!e && !Number.isNaN(Number(e)),
    Oa = e => Ts(e, "number", rs),
    Ws = e => !!e && Number.isInteger(Number(e)),
    J1 = e => e.endsWith("%") && rs(e.slice(0, -1)),
    te = e => Ng.test(e),
    Rn = e => G1.test(e),
    ew = new Set(["length", "size", "percentage"]),
    tw = e => Ts(e, ew, kg),
    nw = e => Ts(e, "position", kg),
    rw = new Set(["image", "url"]),
    sw = e => Ts(e, rw, aw),
    ow = e => Ts(e, "", lw),
    Hs = () => !0,
    Ts = (e, t, n) => {
        const r = Ng.exec(e);
        return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
    },
    iw = e => Y1.test(e) && !q1.test(e),
    kg = () => !1,
    lw = e => X1.test(e),
    aw = e => Z1.test(e),
    uw = () => {
        const e = me("colors"),
            t = me("spacing"),
            n = me("blur"),
            r = me("brightness"),
            s = me("borderColor"),
            o = me("borderRadius"),
            i = me("borderSpacing"),
            l = me("borderWidth"),
            a = me("contrast"),
            c = me("grayscale"),
            p = me("hueRotate"),
            f = me("invert"),
            d = me("gap"),
            y = me("gradientColorStops"),
            w = me("gradientColorStopPositions"),
            v = me("inset"),
            b = me("margin"),
            m = me("opacity"),
            h = me("padding"),
            g = me("saturate"),
            E = me("scale"),
            C = me("sepia"),
            j = me("skew"),
            T = me("space"),
            R = me("translate"),
            B = () => ["auto", "contain", "none"],
            I = () => ["auto", "hidden", "clip", "visible", "scroll"],
            X = () => ["auto", te, t],
            O = () => [te, t],
            U = () => ["", an, Tn],
            L = () => ["auto", rs, te],
            G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            K = () => ["solid", "dashed", "dotted", "double", "none"],
            Z = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            D = () => ["", "0", te],
            Q = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            W = () => [rs, te];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [Hs],
                spacing: [an, Tn],
                blur: ["none", "", Rn, te],
                brightness: W(),
                borderColor: [e],
                borderRadius: ["none", "", "full", Rn, te],
                borderSpacing: O(),
                borderWidth: U(),
                contrast: W(),
                grayscale: D(),
                hueRotate: W(),
                invert: D(),
                gap: O(),
                gradientColorStops: [e],
                gradientColorStopPositions: [J1, Tn],
                inset: X(),
                margin: X(),
                opacity: W(),
                padding: O(),
                saturate: W(),
                scale: W(),
                sepia: D(),
                skew: W(),
                space: O(),
                translate: O()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", te]
                }],
                container: ["container"],
                columns: [{
                    columns: [Rn]
                }],
                "break-after": [{
                    "break-after": Q()
                }],
                "break-before": [{
                    "break-before": Q()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...G(), te]
                }],
                overflow: [{
                    overflow: I()
                }],
                "overflow-x": [{
                    "overflow-x": I()
                }],
                "overflow-y": [{
                    "overflow-y": I()
                }],
                overscroll: [{
                    overscroll: B()
                }],
                "overscroll-x": [{
                    "overscroll-x": B()
                }],
                "overscroll-y": [{
                    "overscroll-y": B()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [v]
                }],
                "inset-x": [{
                    "inset-x": [v]
                }],
                "inset-y": [{
                    "inset-y": [v]
                }],
                start: [{
                    start: [v]
                }],
                end: [{
                    end: [v]
                }],
                top: [{
                    top: [v]
                }],
                right: [{
                    right: [v]
                }],
                bottom: [{
                    bottom: [v]
                }],
                left: [{
                    left: [v]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", Ws, te]
                }],
                basis: [{
                    basis: X()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", te]
                }],
                grow: [{
                    grow: D()
                }],
                shrink: [{
                    shrink: D()
                }],
                order: [{
                    order: ["first", "last", "none", Ws, te]
                }],
                "grid-cols": [{
                    "grid-cols": [Hs]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", Ws, te]
                    }, te]
                }],
                "col-start": [{
                    "col-start": L()
                }],
                "col-end": [{
                    "col-end": L()
                }],
                "grid-rows": [{
                    "grid-rows": [Hs]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [Ws, te]
                    }, te]
                }],
                "row-start": [{
                    "row-start": L()
                }],
                "row-end": [{
                    "row-end": L()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", te]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", te]
                }],
                gap: [{
                    gap: [d]
                }],
                "gap-x": [{
                    "gap-x": [d]
                }],
                "gap-y": [{
                    "gap-y": [d]
                }],
                "justify-content": [{
                    justify: ["normal", ...k()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...k(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...k(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [h]
                }],
                px: [{
                    px: [h]
                }],
                py: [{
                    py: [h]
                }],
                ps: [{
                    ps: [h]
                }],
                pe: [{
                    pe: [h]
                }],
                pt: [{
                    pt: [h]
                }],
                pr: [{
                    pr: [h]
                }],
                pb: [{
                    pb: [h]
                }],
                pl: [{
                    pl: [h]
                }],
                m: [{
                    m: [b]
                }],
                mx: [{
                    mx: [b]
                }],
                my: [{
                    my: [b]
                }],
                ms: [{
                    ms: [b]
                }],
                me: [{
                    me: [b]
                }],
                mt: [{
                    mt: [b]
                }],
                mr: [{
                    mr: [b]
                }],
                mb: [{
                    mb: [b]
                }],
                ml: [{
                    ml: [b]
                }],
                "space-x": [{
                    "space-x": [T]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [T]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", te, t]
                }],
                "min-w": [{
                    "min-w": [te, t, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [te, t, "none", "full", "min", "max", "fit", "prose", {
                        screen: [Rn]
                    }, Rn]
                }],
                h: [{
                    h: [te, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [te, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [te, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [te, t, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", Rn, Tn]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Oa]
                }],
                "font-family": [{
                    font: [Hs]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", te]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", rs, Oa]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", an, te]
                }],
                "list-image": [{
                    "list-image": ["none", te]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", te]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [e]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [m]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [e]
                }],
                "text-opacity": [{
                    "text-opacity": [m]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...K(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", an, Tn]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", an, te]
                }],
                "text-decoration-color": [{
                    decoration: [e]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: O()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", te]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", te]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [m]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...G(), nw]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", tw]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, sw]
                }],
                "bg-color": [{
                    bg: [e]
                }],
                "gradient-from-pos": [{
                    from: [w]
                }],
                "gradient-via-pos": [{
                    via: [w]
                }],
                "gradient-to-pos": [{
                    to: [w]
                }],
                "gradient-from": [{
                    from: [y]
                }],
                "gradient-via": [{
                    via: [y]
                }],
                "gradient-to": [{
                    to: [y]
                }],
                rounded: [{
                    rounded: [o]
                }],
                "rounded-s": [{
                    "rounded-s": [o]
                }],
                "rounded-e": [{
                    "rounded-e": [o]
                }],
                "rounded-t": [{
                    "rounded-t": [o]
                }],
                "rounded-r": [{
                    "rounded-r": [o]
                }],
                "rounded-b": [{
                    "rounded-b": [o]
                }],
                "rounded-l": [{
                    "rounded-l": [o]
                }],
                "rounded-ss": [{
                    "rounded-ss": [o]
                }],
                "rounded-se": [{
                    "rounded-se": [o]
                }],
                "rounded-ee": [{
                    "rounded-ee": [o]
                }],
                "rounded-es": [{
                    "rounded-es": [o]
                }],
                "rounded-tl": [{
                    "rounded-tl": [o]
                }],
                "rounded-tr": [{
                    "rounded-tr": [o]
                }],
                "rounded-br": [{
                    "rounded-br": [o]
                }],
                "rounded-bl": [{
                    "rounded-bl": [o]
                }],
                "border-w": [{
                    border: [l]
                }],
                "border-w-x": [{
                    "border-x": [l]
                }],
                "border-w-y": [{
                    "border-y": [l]
                }],
                "border-w-s": [{
                    "border-s": [l]
                }],
                "border-w-e": [{
                    "border-e": [l]
                }],
                "border-w-t": [{
                    "border-t": [l]
                }],
                "border-w-r": [{
                    "border-r": [l]
                }],
                "border-w-b": [{
                    "border-b": [l]
                }],
                "border-w-l": [{
                    "border-l": [l]
                }],
                "border-opacity": [{
                    "border-opacity": [m]
                }],
                "border-style": [{
                    border: [...K(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [l]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [l]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [m]
                }],
                "divide-style": [{
                    divide: K()
                }],
                "border-color": [{
                    border: [s]
                }],
                "border-color-x": [{
                    "border-x": [s]
                }],
                "border-color-y": [{
                    "border-y": [s]
                }],
                "border-color-s": [{
                    "border-s": [s]
                }],
                "border-color-e": [{
                    "border-e": [s]
                }],
                "border-color-t": [{
                    "border-t": [s]
                }],
                "border-color-r": [{
                    "border-r": [s]
                }],
                "border-color-b": [{
                    "border-b": [s]
                }],
                "border-color-l": [{
                    "border-l": [s]
                }],
                "divide-color": [{
                    divide: [s]
                }],
                "outline-style": [{
                    outline: ["", ...K()]
                }],
                "outline-offset": [{
                    "outline-offset": [an, te]
                }],
                "outline-w": [{
                    outline: [an, Tn]
                }],
                "outline-color": [{
                    outline: [e]
                }],
                "ring-w": [{
                    ring: U()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [e]
                }],
                "ring-opacity": [{
                    "ring-opacity": [m]
                }],
                "ring-offset-w": [{
                    "ring-offset": [an, Tn]
                }],
                "ring-offset-color": [{
                    "ring-offset": [e]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", Rn, ow]
                }],
                "shadow-color": [{
                    shadow: [Hs]
                }],
                opacity: [{
                    opacity: [m]
                }],
                "mix-blend": [{
                    "mix-blend": [...Z(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": Z()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [n]
                }],
                brightness: [{
                    brightness: [r]
                }],
                contrast: [{
                    contrast: [a]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", Rn, te]
                }],
                grayscale: [{
                    grayscale: [c]
                }],
                "hue-rotate": [{
                    "hue-rotate": [p]
                }],
                invert: [{
                    invert: [f]
                }],
                saturate: [{
                    saturate: [g]
                }],
                sepia: [{
                    sepia: [C]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [n]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [r]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [a]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [c]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [p]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [f]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [m]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [g]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [C]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [i]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [i]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [i]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", te]
                }],
                duration: [{
                    duration: W()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", te]
                }],
                delay: [{
                    delay: W()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", te]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [E]
                }],
                "scale-x": [{
                    "scale-x": [E]
                }],
                "scale-y": [{
                    "scale-y": [E]
                }],
                rotate: [{
                    rotate: [Ws, te]
                }],
                "translate-x": [{
                    "translate-x": [R]
                }],
                "translate-y": [{
                    "translate-y": [R]
                }],
                "skew-x": [{
                    "skew-x": [j]
                }],
                "skew-y": [{
                    "skew-y": [j]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", te]
                }],
                accent: [{
                    accent: ["auto", e]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", te]
                }],
                "caret-color": [{
                    caret: [e]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": O()
                }],
                "scroll-mx": [{
                    "scroll-mx": O()
                }],
                "scroll-my": [{
                    "scroll-my": O()
                }],
                "scroll-ms": [{
                    "scroll-ms": O()
                }],
                "scroll-me": [{
                    "scroll-me": O()
                }],
                "scroll-mt": [{
                    "scroll-mt": O()
                }],
                "scroll-mr": [{
                    "scroll-mr": O()
                }],
                "scroll-mb": [{
                    "scroll-mb": O()
                }],
                "scroll-ml": [{
                    "scroll-ml": O()
                }],
                "scroll-p": [{
                    "scroll-p": O()
                }],
                "scroll-px": [{
                    "scroll-px": O()
                }],
                "scroll-py": [{
                    "scroll-py": O()
                }],
                "scroll-ps": [{
                    "scroll-ps": O()
                }],
                "scroll-pe": [{
                    "scroll-pe": O()
                }],
                "scroll-pt": [{
                    "scroll-pt": O()
                }],
                "scroll-pr": [{
                    "scroll-pr": O()
                }],
                "scroll-pb": [{
                    "scroll-pb": O()
                }],
                "scroll-pl": [{
                    "scroll-pl": O()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", te]
                }],
                fill: [{
                    fill: [e, "none"]
                }],
                "stroke-w": [{
                    stroke: [an, Tn, Oa]
                }],
                stroke: [{
                    stroke: [e, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    cw = H1(uw);

function Te(...e) {
    return cw(pg(e))
}
const dw = g1,
    jg = x.forwardRef(({
        className: e,
        ...t
    }, n) => u.jsx(ig, {
        ref: n,
        className: Te("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
        ...t
    }));
jg.displayName = ig.displayName;
const fw = Yc("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    Pg = x.forwardRef(({
        className: e,
        variant: t,
        ...n
    }, r) => u.jsx(lg, {
        ref: r,
        className: Te(fw({
            variant: t
        }), e),
        ...n
    }));
Pg.displayName = lg.displayName;
const pw = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx(cg, {
    ref: n,
    className: Te("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
    ...t
}));
pw.displayName = cg.displayName;
const Tg = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx(dg, {
    ref: n,
    className: Te("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: u.jsx(bg, {
        className: "h-4 w-4"
    })
}));
Tg.displayName = dg.displayName;
const Rg = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx(ag, {
    ref: n,
    className: Te("text-sm font-semibold", e),
    ...t
}));
Rg.displayName = ag.displayName;
const _g = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx(ug, {
    ref: n,
    className: Te("text-sm opacity-90", e),
    ...t
}));
_g.displayName = ug.displayName;

function hw() {
    const {
        toasts: e
    } = kx();
    return u.jsxs(dw, {
        children: [e.map(function({
            id: t,
            title: n,
            description: r,
            action: s,
            ...o
        }) {
            return u.jsxs(Pg, { ...o,
                children: [u.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && u.jsx(Rg, {
                        children: n
                    }), r && u.jsx(_g, {
                        children: r
                    })]
                }), s, u.jsx(Tg, {})]
            }, t)
        }), u.jsx(jg, {})]
    })
}
var Of = ["light", "dark"],
    mw = "(prefers-color-scheme: dark)",
    gw = x.createContext(void 0),
    vw = {
        setTheme: e => {},
        themes: []
    },
    yw = () => {
        var e;
        return (e = x.useContext(gw)) != null ? e : vw
    };
x.memo(({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: s,
    defaultTheme: o,
    value: i,
    attrs: l,
    nonce: a
}) => {
    let c = o === "system",
        p = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(w=>`'${w}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`,
        f = s ? Of.includes(o) && o ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : "",
        d = (w, v = !1, b = !0) => {
            let m = i ? i[w] : w,
                h = v ? w + "|| ''" : `'${m}'`,
                g = "";
            return s && b && !v && Of.includes(w) && (g += `d.style.colorScheme = '${w}';`), n === "class" ? v || m ? g += `c.add(${h})` : g += "null" : m && (g += `d[s](n,${h})`), g
        },
        y = e ? `!function(){${p}${d(e)}}()` : r ? `!function(){try{${p}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${c})){var t='${mw}',m=window.matchMedia(t);if(m.media!==t||m.matches){${d("dark")}}else{${d("light")}}}else if(e){${i?`var x=${JSON.stringify(i)};`:""}${d(i?"x[e]":"e",!0)}}${c?"":"else{"+d(o,!1,!1)+"}"}${f}}catch(e){}}()` : `!function(){try{${p}var e=localStorage.getItem('${t}');if(e){${i?`var x=${JSON.stringify(i)};`:""}${d(i?"x[e]":"e",!0)}}else{${d(o,!1,!1)};}${f}}catch(t){}}();`;
    return x.createElement("script", {
        nonce: a,
        dangerouslySetInnerHTML: {
            __html: y
        }
    })
});
var xw = e => {
        switch (e) {
            case "success":
                return Sw;
            case "info":
                return Cw;
            case "warning":
                return Ew;
            case "error":
                return Nw;
            default:
                return null
        }
    },
    ww = Array(12).fill(0),
    bw = ({
        visible: e
    }) => A.createElement("div", {
        className: "sonner-loading-wrapper",
        "data-visible": e
    }, A.createElement("div", {
        className: "sonner-spinner"
    }, ww.map((t, n) => A.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${n}`
    })))),
    Sw = A.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, A.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    Ew = A.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, A.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    Cw = A.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, A.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    Nw = A.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, A.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    kw = () => {
        let [e, t] = A.useState(document.hidden);
        return A.useEffect(() => {
            let n = () => {
                t(document.hidden)
            };
            return document.addEventListener("visibilitychange", n), () => window.removeEventListener("visibilitychange", n)
        }, []), e
    },
    zu = 1,
    jw = class {
        constructor() {
            this.subscribe = e => (this.subscribers.push(e), () => {
                let t = this.subscribers.indexOf(e);
                this.subscribers.splice(t, 1)
            }), this.publish = e => {
                this.subscribers.forEach(t => t(e))
            }, this.addToast = e => {
                this.publish(e), this.toasts = [...this.toasts, e]
            }, this.create = e => {
                var t;
                let {
                    message: n,
                    ...r
                } = e, s = typeof(e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : zu++, o = this.toasts.find(l => l.id === s), i = e.dismissible === void 0 ? !0 : e.dismissible;
                return o ? this.toasts = this.toasts.map(l => l.id === s ? (this.publish({ ...l,
                    ...e,
                    id: s,
                    title: n
                }), { ...l,
                    ...e,
                    id: s,
                    dismissible: i,
                    title: n
                }) : l) : this.addToast({
                    title: n,
                    ...r,
                    dismissible: i,
                    id: s
                }), s
            }, this.dismiss = e => (e || this.toasts.forEach(t => {
                this.subscribers.forEach(n => n({
                    id: t.id,
                    dismiss: !0
                }))
            }), this.subscribers.forEach(t => t({
                id: e,
                dismiss: !0
            })), e), this.message = (e, t) => this.create({ ...t,
                message: e
            }), this.error = (e, t) => this.create({ ...t,
                message: e,
                type: "error"
            }), this.success = (e, t) => this.create({ ...t,
                type: "success",
                message: e
            }), this.info = (e, t) => this.create({ ...t,
                type: "info",
                message: e
            }), this.warning = (e, t) => this.create({ ...t,
                type: "warning",
                message: e
            }), this.loading = (e, t) => this.create({ ...t,
                type: "loading",
                message: e
            }), this.promise = (e, t) => {
                if (!t) return;
                let n;
                t.loading !== void 0 && (n = this.create({ ...t,
                    promise: e,
                    type: "loading",
                    message: t.loading,
                    description: typeof t.description != "function" ? t.description : void 0
                }));
                let r = e instanceof Promise ? e : e(),
                    s = n !== void 0;
                return r.then(async o => {
                    if (Tw(o) && !o.ok) {
                        s = !1;
                        let i = typeof t.error == "function" ? await t.error(`HTTP error! status: ${o.status}`) : t.error,
                            l = typeof t.description == "function" ? await t.description(`HTTP error! status: ${o.status}`) : t.description;
                        this.create({
                            id: n,
                            type: "error",
                            message: i,
                            description: l
                        })
                    } else if (t.success !== void 0) {
                        s = !1;
                        let i = typeof t.success == "function" ? await t.success(o) : t.success,
                            l = typeof t.description == "function" ? await t.description(o) : t.description;
                        this.create({
                            id: n,
                            type: "success",
                            message: i,
                            description: l
                        })
                    }
                }).catch(async o => {
                    if (t.error !== void 0) {
                        s = !1;
                        let i = typeof t.error == "function" ? await t.error(o) : t.error,
                            l = typeof t.description == "function" ? await t.description(o) : t.description;
                        this.create({
                            id: n,
                            type: "error",
                            message: i,
                            description: l
                        })
                    }
                }).finally(() => {
                    var o;
                    s && (this.dismiss(n), n = void 0), (o = t.finally) == null || o.call(t)
                }), n
            }, this.custom = (e, t) => {
                let n = (t == null ? void 0 : t.id) || zu++;
                return this.create({
                    jsx: e(n),
                    id: n,
                    ...t
                }), n
            }, this.subscribers = [], this.toasts = []
        }
    },
    dt = new jw,
    Pw = (e, t) => {
        let n = (t == null ? void 0 : t.id) || zu++;
        return dt.addToast({
            title: e,
            ...t,
            id: n
        }), n
    },
    Tw = e => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number",
    Rw = Pw,
    _w = () => dt.toasts;
Object.assign(Rw, {
    success: dt.success,
    info: dt.info,
    warning: dt.warning,
    error: dt.error,
    custom: dt.custom,
    message: dt.message,
    promise: dt.promise,
    dismiss: dt.dismiss,
    loading: dt.loading
}, {
    getHistory: _w
});

function Aw(e, {
    insertAt: t
} = {}) {
    if (typeof document > "u") return;
    let n = document.head || document.getElementsByTagName("head")[0],
        r = document.createElement("style");
    r.type = "text/css", t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r), r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
Aw(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999}:where([data-sonner-toaster][data-x-position="right"]){right:max(var(--offset),env(safe-area-inset-right))}:where([data-sonner-toaster][data-x-position="left"]){left:max(var(--offset),env(safe-area-inset-left))}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:max(var(--offset),env(safe-area-inset-top))}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:max(var(--offset),env(safe-area-inset-bottom))}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;background:var(--gray1);color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:0;right:0;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount, 0px));transition:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation:swipe-out .2s ease-out forwards}@keyframes swipe-out{0%{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount)));opacity:1}to{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount) + var(--lift) * -100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;--mobile-offset: 16px;right:var(--mobile-offset);left:var(--mobile-offset);width:100%}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset)}[data-sonner-toaster][data-y-position=bottom]{bottom:20px}[data-sonner-toaster][data-y-position=top]{top:20px}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset);right:var(--mobile-offset);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);

function Ei(e) {
    return e.label !== void 0
}
var Ow = 3,
    Fw = "32px",
    Mw = 4e3,
    Lw = 356,
    Dw = 14,
    Iw = 20,
    zw = 200;

function $w(...e) {
    return e.filter(Boolean).join(" ")
}
var Vw = e => {
    var t, n, r, s, o, i, l, a, c, p;
    let {
        invert: f,
        toast: d,
        unstyled: y,
        interacting: w,
        setHeights: v,
        visibleToasts: b,
        heights: m,
        index: h,
        toasts: g,
        expanded: E,
        removeToast: C,
        defaultRichColors: j,
        closeButton: T,
        style: R,
        cancelButtonStyle: B,
        actionButtonStyle: I,
        className: X = "",
        descriptionClassName: O = "",
        duration: U,
        position: L,
        gap: G,
        loadingIcon: K,
        expandByDefault: Z,
        classNames: k,
        icons: D,
        closeButtonAriaLabel: Q = "Close toast",
        pauseWhenPageIsHidden: W,
        cn: Y
    } = e, [re, ce] = A.useState(!1), [Ke, oe] = A.useState(!1), [nt, wt] = A.useState(!1), [Tt, Bt] = A.useState(!1), [cr, Cn] = A.useState(0), [Wt, Nn] = A.useState(0), Os = A.useRef(null), ln = A.useRef(null), Zo = h === 0, S = h + 1 <= b, N = d.type, P = d.dismissible !== !1, V = d.className || "", z = d.descriptionClassName || "", M = A.useMemo(() => m.findIndex(ee => ee.toastId === d.id) || 0, [m, d.id]), q = A.useMemo(() => {
        var ee;
        return (ee = d.closeButton) != null ? ee : T
    }, [d.closeButton, T]), J = A.useMemo(() => d.duration || U || Mw, [d.duration, U]), Ee = A.useRef(0), pe = A.useRef(0), Ht = A.useRef(0), kn = A.useRef(null), [Fr, Fs] = L.split("-"), Jo = A.useMemo(() => m.reduce((ee, he, de) => de >= M ? ee : ee + he.height, 0), [m, M]), Ms = kw(), ta = d.invert || f, Mr = N === "loading";
    pe.current = A.useMemo(() => M * G + Jo, [M, Jo]), A.useEffect(() => {
        ce(!0)
    }, []), A.useLayoutEffect(() => {
        if (!re) return;
        let ee = ln.current,
            he = ee.style.height;
        ee.style.height = "auto";
        let de = ee.getBoundingClientRect().height;
        ee.style.height = he, Nn(de), v(Qt => Qt.find(Kt => Kt.toastId === d.id) ? Qt.map(Kt => Kt.toastId === d.id ? { ...Kt,
            height: de
        } : Kt) : [{
            toastId: d.id,
            height: de,
            position: d.position
        }, ...Qt])
    }, [re, d.title, d.description, v, d.id]);
    let jn = A.useCallback(() => {
        oe(!0), Cn(pe.current), v(ee => ee.filter(he => he.toastId !== d.id)), setTimeout(() => {
            C(d)
        }, zw)
    }, [d, C, v, pe]);
    A.useEffect(() => {
        if (d.promise && N === "loading" || d.duration === 1 / 0 || d.type === "loading") return;
        let ee, he = J;
        return E || w || W && Ms ? (() => {
            if (Ht.current < Ee.current) {
                let de = new Date().getTime() - Ee.current;
                he = he - de
            }
            Ht.current = new Date().getTime()
        })() : he !== 1 / 0 && (Ee.current = new Date().getTime(), ee = setTimeout(() => {
            var de;
            (de = d.onAutoClose) == null || de.call(d, d), jn()
        }, he)), () => clearTimeout(ee)
    }, [E, w, Z, d, J, jn, d.promise, N, W, Ms]), A.useEffect(() => {
        let ee = ln.current;
        if (ee) {
            let he = ee.getBoundingClientRect().height;
            return Nn(he), v(de => [{
                toastId: d.id,
                height: he,
                position: d.position
            }, ...de]), () => v(de => de.filter(Qt => Qt.toastId !== d.id))
        }
    }, [v, d.id]), A.useEffect(() => {
        d.delete && jn()
    }, [jn, d.delete]);

    function Qv() {
        return D != null && D.loading ? A.createElement("div", {
            className: "sonner-loader",
            "data-visible": N === "loading"
        }, D.loading) : K ? A.createElement("div", {
            className: "sonner-loader",
            "data-visible": N === "loading"
        }, K) : A.createElement(bw, {
            visible: N === "loading"
        })
    }
    return A.createElement("li", {
        "aria-live": d.important ? "assertive" : "polite",
        "aria-atomic": "true",
        role: "status",
        tabIndex: 0,
        ref: ln,
        className: Y(X, V, k == null ? void 0 : k.toast, (t = d == null ? void 0 : d.classNames) == null ? void 0 : t.toast, k == null ? void 0 : k.default, k == null ? void 0 : k[N], (n = d == null ? void 0 : d.classNames) == null ? void 0 : n[N]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = d.richColors) != null ? r : j,
        "data-styled": !(d.jsx || d.unstyled || y),
        "data-mounted": re,
        "data-promise": !!d.promise,
        "data-removed": Ke,
        "data-visible": S,
        "data-y-position": Fr,
        "data-x-position": Fs,
        "data-index": h,
        "data-front": Zo,
        "data-swiping": nt,
        "data-dismissible": P,
        "data-type": N,
        "data-invert": ta,
        "data-swipe-out": Tt,
        "data-expanded": !!(E || Z && re),
        style: {
            "--index": h,
            "--toasts-before": h,
            "--z-index": g.length - h,
            "--offset": `${Ke?cr:pe.current}px`,
            "--initial-height": Z ? "auto" : `${Wt}px`,
            ...R,
            ...d.style
        },
        onPointerDown: ee => {
            Mr || !P || (Os.current = new Date, Cn(pe.current), ee.target.setPointerCapture(ee.pointerId), ee.target.tagName !== "BUTTON" && (wt(!0), kn.current = {
                x: ee.clientX,
                y: ee.clientY
            }))
        },
        onPointerUp: () => {
            var ee, he, de, Qt;
            if (Tt || !P) return;
            kn.current = null;
            let Kt = Number(((ee = ln.current) == null ? void 0 : ee.style.getPropertyValue("--swipe-amount").replace("px", "")) || 0),
                ei = new Date().getTime() - ((he = Os.current) == null ? void 0 : he.getTime()),
                Kv = Math.abs(Kt) / ei;
            if (Math.abs(Kt) >= Iw || Kv > .11) {
                Cn(pe.current), (de = d.onDismiss) == null || de.call(d, d), jn(), Bt(!0);
                return
            }(Qt = ln.current) == null || Qt.style.setProperty("--swipe-amount", "0px"), wt(!1)
        },
        onPointerMove: ee => {
            var he;
            if (!kn.current || !P) return;
            let de = ee.clientY - kn.current.y,
                Qt = ee.clientX - kn.current.x,
                Kt = (Fr === "top" ? Math.min : Math.max)(0, de),
                ei = ee.pointerType === "touch" ? 10 : 2;
            Math.abs(Kt) > ei ? (he = ln.current) == null || he.style.setProperty("--swipe-amount", `${de}px`) : Math.abs(Qt) > ei && (kn.current = null)
        }
    }, q && !d.jsx ? A.createElement("button", {
        "aria-label": Q,
        "data-disabled": Mr,
        "data-close-button": !0,
        onClick: Mr || !P ? () => {} : () => {
            var ee;
            jn(), (ee = d.onDismiss) == null || ee.call(d, d)
        },
        className: Y(k == null ? void 0 : k.closeButton, (s = d == null ? void 0 : d.classNames) == null ? void 0 : s.closeButton)
    }, A.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, A.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), A.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    }))) : null, d.jsx || A.isValidElement(d.title) ? d.jsx || d.title : A.createElement(A.Fragment, null, N || d.icon || d.promise ? A.createElement("div", {
        "data-icon": "",
        className: Y(k == null ? void 0 : k.icon, (o = d == null ? void 0 : d.classNames) == null ? void 0 : o.icon)
    }, d.promise || d.type === "loading" && !d.icon ? d.icon || Qv() : null, d.type !== "loading" ? d.icon || (D == null ? void 0 : D[N]) || xw(N) : null) : null, A.createElement("div", {
        "data-content": "",
        className: Y(k == null ? void 0 : k.content, (i = d == null ? void 0 : d.classNames) == null ? void 0 : i.content)
    }, A.createElement("div", {
        "data-title": "",
        className: Y(k == null ? void 0 : k.title, (l = d == null ? void 0 : d.classNames) == null ? void 0 : l.title)
    }, d.title), d.description ? A.createElement("div", {
        "data-description": "",
        className: Y(O, z, k == null ? void 0 : k.description, (a = d == null ? void 0 : d.classNames) == null ? void 0 : a.description)
    }, d.description) : null), A.isValidElement(d.cancel) ? d.cancel : d.cancel && Ei(d.cancel) ? A.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: d.cancelButtonStyle || B,
        onClick: ee => {
            var he, de;
            Ei(d.cancel) && P && ((de = (he = d.cancel).onClick) == null || de.call(he, ee), jn())
        },
        className: Y(k == null ? void 0 : k.cancelButton, (c = d == null ? void 0 : d.classNames) == null ? void 0 : c.cancelButton)
    }, d.cancel.label) : null, A.isValidElement(d.action) ? d.action : d.action && Ei(d.action) ? A.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: d.actionButtonStyle || I,
        onClick: ee => {
            var he, de;
            Ei(d.action) && (ee.defaultPrevented || ((de = (he = d.action).onClick) == null || de.call(he, ee), jn()))
        },
        className: Y(k == null ? void 0 : k.actionButton, (p = d == null ? void 0 : d.classNames) == null ? void 0 : p.actionButton)
    }, d.action.label) : null))
};

function Ff() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
var Uw = e => {
    let {
        invert: t,
        position: n = "bottom-right",
        hotkey: r = ["altKey", "KeyT"],
        expand: s,
        closeButton: o,
        className: i,
        offset: l,
        theme: a = "light",
        richColors: c,
        duration: p,
        style: f,
        visibleToasts: d = Ow,
        toastOptions: y,
        dir: w = Ff(),
        gap: v = Dw,
        loadingIcon: b,
        icons: m,
        containerAriaLabel: h = "Notifications",
        pauseWhenPageIsHidden: g,
        cn: E = $w
    } = e, [C, j] = A.useState([]), T = A.useMemo(() => Array.from(new Set([n].concat(C.filter(W => W.position).map(W => W.position)))), [C, n]), [R, B] = A.useState([]), [I, X] = A.useState(!1), [O, U] = A.useState(!1), [L, G] = A.useState(a !== "system" ? a : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), K = A.useRef(null), Z = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), k = A.useRef(null), D = A.useRef(!1), Q = A.useCallback(W => {
        var Y;
        (Y = C.find(re => re.id === W.id)) != null && Y.delete || dt.dismiss(W.id), j(re => re.filter(({
            id: ce
        }) => ce !== W.id))
    }, [C]);
    return A.useEffect(() => dt.subscribe(W => {
        if (W.dismiss) {
            j(Y => Y.map(re => re.id === W.id ? { ...re,
                delete: !0
            } : re));
            return
        }
        setTimeout(() => {
            Dm.flushSync(() => {
                j(Y => {
                    let re = Y.findIndex(ce => ce.id === W.id);
                    return re !== -1 ? [...Y.slice(0, re), { ...Y[re],
                        ...W
                    }, ...Y.slice(re + 1)] : [W, ...Y]
                })
            })
        })
    }), []), A.useEffect(() => {
        if (a !== "system") {
            G(a);
            return
        }
        a === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? G("dark") : G("light")), typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({
            matches: W
        }) => {
            G(W ? "dark" : "light")
        })
    }, [a]), A.useEffect(() => {
        C.length <= 1 && X(!1)
    }, [C]), A.useEffect(() => {
        let W = Y => {
            var re, ce;
            r.every(Ke => Y[Ke] || Y.code === Ke) && (X(!0), (re = K.current) == null || re.focus()), Y.code === "Escape" && (document.activeElement === K.current || (ce = K.current) != null && ce.contains(document.activeElement)) && X(!1)
        };
        return document.addEventListener("keydown", W), () => document.removeEventListener("keydown", W)
    }, [r]), A.useEffect(() => {
        if (K.current) return () => {
            k.current && (k.current.focus({
                preventScroll: !0
            }), k.current = null, D.current = !1)
        }
    }, [K.current]), C.length ? A.createElement("section", {
        "aria-label": `${h} ${Z}`,
        tabIndex: -1
    }, T.map((W, Y) => {
        var re;
        let [ce, Ke] = W.split("-");
        return A.createElement("ol", {
            key: W,
            dir: w === "auto" ? Ff() : w,
            tabIndex: -1,
            ref: K,
            className: i,
            "data-sonner-toaster": !0,
            "data-theme": L,
            "data-y-position": ce,
            "data-x-position": Ke,
            style: {
                "--front-toast-height": `${((re=R[0])==null?void 0:re.height)||0}px`,
                "--offset": typeof l == "number" ? `${l}px` : l || Fw,
                "--width": `${Lw}px`,
                "--gap": `${v}px`,
                ...f
            },
            onBlur: oe => {
                D.current && !oe.currentTarget.contains(oe.relatedTarget) && (D.current = !1, k.current && (k.current.focus({
                    preventScroll: !0
                }), k.current = null))
            },
            onFocus: oe => {
                oe.target instanceof HTMLElement && oe.target.dataset.dismissible === "false" || D.current || (D.current = !0, k.current = oe.relatedTarget)
            },
            onMouseEnter: () => X(!0),
            onMouseMove: () => X(!0),
            onMouseLeave: () => {
                O || X(!1)
            },
            onPointerDown: oe => {
                oe.target instanceof HTMLElement && oe.target.dataset.dismissible === "false" || U(!0)
            },
            onPointerUp: () => U(!1)
        }, C.filter(oe => !oe.position && Y === 0 || oe.position === W).map((oe, nt) => {
            var wt, Tt;
            return A.createElement(Vw, {
                key: oe.id,
                icons: m,
                index: nt,
                toast: oe,
                defaultRichColors: c,
                duration: (wt = y == null ? void 0 : y.duration) != null ? wt : p,
                className: y == null ? void 0 : y.className,
                descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                invert: t,
                visibleToasts: d,
                closeButton: (Tt = y == null ? void 0 : y.closeButton) != null ? Tt : o,
                interacting: O,
                position: W,
                style: y == null ? void 0 : y.style,
                unstyled: y == null ? void 0 : y.unstyled,
                classNames: y == null ? void 0 : y.classNames,
                cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                removeToast: Q,
                toasts: C.filter(Bt => Bt.position == oe.position),
                heights: R.filter(Bt => Bt.position == oe.position),
                setHeights: B,
                expandByDefault: s,
                gap: v,
                loadingIcon: b,
                expanded: I,
                pauseWhenPageIsHidden: g,
                cn: E
            })
        }))
    })) : null
};
const Bw = ({ ...e
    }) => {
        const {
            theme: t = "system"
        } = yw();
        return u.jsx(Uw, {
            theme: t,
            className: "toaster group",
            toastOptions: {
                classNames: {
                    toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
                }
            },
            ...e
        })
    },
    Ww = ["top", "right", "bottom", "left"],
    rr = Math.min,
    pt = Math.max,
    hl = Math.round,
    Ci = Math.floor,
    sr = e => ({
        x: e,
        y: e
    }),
    Hw = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    },
    Qw = {
        start: "end",
        end: "start"
    };

function $u(e, t, n) {
    return pt(e, rr(t, n))
}

function bn(e, t) {
    return typeof e == "function" ? e(t) : e
}

function Sn(e) {
    return e.split("-")[0]
}

function Rs(e) {
    return e.split("-")[1]
}

function Xc(e) {
    return e === "x" ? "y" : "x"
}

function Zc(e) {
    return e === "y" ? "height" : "width"
}

function or(e) {
    return ["top", "bottom"].includes(Sn(e)) ? "y" : "x"
}

function Jc(e) {
    return Xc(or(e))
}

function Kw(e, t, n) {
    n === void 0 && (n = !1);
    const r = Rs(e),
        s = Jc(e),
        o = Zc(s);
    let i = s === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[o] > t.floating[o] && (i = ml(i)), [i, ml(i)]
}

function Gw(e) {
    const t = ml(e);
    return [Vu(e), t, Vu(t)]
}

function Vu(e) {
    return e.replace(/start|end/g, t => Qw[t])
}

function Yw(e, t, n) {
    const r = ["left", "right"],
        s = ["right", "left"],
        o = ["top", "bottom"],
        i = ["bottom", "top"];
    switch (e) {
        case "top":
        case "bottom":
            return n ? t ? s : r : t ? r : s;
        case "left":
        case "right":
            return t ? o : i;
        default:
            return []
    }
}

function qw(e, t, n, r) {
    const s = Rs(e);
    let o = Yw(Sn(e), n === "start", r);
    return s && (o = o.map(i => i + "-" + s), t && (o = o.concat(o.map(Vu)))), o
}

function ml(e) {
    return e.replace(/left|right|bottom|top/g, t => Hw[t])
}

function Xw(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Ag(e) {
    return typeof e != "number" ? Xw(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function gl(e) {
    const {
        x: t,
        y: n,
        width: r,
        height: s
    } = e;
    return {
        width: r,
        height: s,
        top: n,
        left: t,
        right: t + r,
        bottom: n + s,
        x: t,
        y: n
    }
}

function Mf(e, t, n) {
    let {
        reference: r,
        floating: s
    } = e;
    const o = or(t),
        i = Jc(t),
        l = Zc(i),
        a = Sn(t),
        c = o === "y",
        p = r.x + r.width / 2 - s.width / 2,
        f = r.y + r.height / 2 - s.height / 2,
        d = r[l] / 2 - s[l] / 2;
    let y;
    switch (a) {
        case "top":
            y = {
                x: p,
                y: r.y - s.height
            };
            break;
        case "bottom":
            y = {
                x: p,
                y: r.y + r.height
            };
            break;
        case "right":
            y = {
                x: r.x + r.width,
                y: f
            };
            break;
        case "left":
            y = {
                x: r.x - s.width,
                y: f
            };
            break;
        default:
            y = {
                x: r.x,
                y: r.y
            }
    }
    switch (Rs(t)) {
        case "start":
            y[i] -= d * (n && c ? -1 : 1);
            break;
        case "end":
            y[i] += d * (n && c ? -1 : 1);
            break
    }
    return y
}
const Zw = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: s = "absolute",
        middleware: o = [],
        platform: i
    } = n, l = o.filter(Boolean), a = await (i.isRTL == null ? void 0 : i.isRTL(t));
    let c = await i.getElementRects({
            reference: e,
            floating: t,
            strategy: s
        }),
        {
            x: p,
            y: f
        } = Mf(c, r, a),
        d = r,
        y = {},
        w = 0;
    for (let v = 0; v < l.length; v++) {
        const {
            name: b,
            fn: m
        } = l[v], {
            x: h,
            y: g,
            data: E,
            reset: C
        } = await m({
            x: p,
            y: f,
            initialPlacement: r,
            placement: d,
            strategy: s,
            middlewareData: y,
            rects: c,
            platform: i,
            elements: {
                reference: e,
                floating: t
            }
        });
        p = h ? ? p, f = g ? ? f, y = { ...y,
            [b]: { ...y[b],
                ...E
            }
        }, C && w <= 50 && (w++, typeof C == "object" && (C.placement && (d = C.placement), C.rects && (c = C.rects === !0 ? await i.getElementRects({
            reference: e,
            floating: t,
            strategy: s
        }) : C.rects), {
            x: p,
            y: f
        } = Mf(c, d, a)), v = -1)
    }
    return {
        x: p,
        y: f,
        placement: d,
        strategy: s,
        middlewareData: y
    }
};
async function Fo(e, t) {
    var n;
    t === void 0 && (t = {});
    const {
        x: r,
        y: s,
        platform: o,
        rects: i,
        elements: l,
        strategy: a
    } = e, {
        boundary: c = "clippingAncestors",
        rootBoundary: p = "viewport",
        elementContext: f = "floating",
        altBoundary: d = !1,
        padding: y = 0
    } = bn(t, e), w = Ag(y), b = l[d ? f === "floating" ? "reference" : "floating" : f], m = gl(await o.getClippingRect({
        element: (n = await (o.isElement == null ? void 0 : o.isElement(b))) == null || n ? b : b.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(l.floating)),
        boundary: c,
        rootBoundary: p,
        strategy: a
    })), h = f === "floating" ? {
        x: r,
        y: s,
        width: i.floating.width,
        height: i.floating.height
    } : i.reference, g = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l.floating)), E = await (o.isElement == null ? void 0 : o.isElement(g)) ? await (o.getScale == null ? void 0 : o.getScale(g)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, C = gl(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: l,
        rect: h,
        offsetParent: g,
        strategy: a
    }) : h);
    return {
        top: (m.top - C.top + w.top) / E.y,
        bottom: (C.bottom - m.bottom + w.bottom) / E.y,
        left: (m.left - C.left + w.left) / E.x,
        right: (C.right - m.right + w.right) / E.x
    }
}
const Jw = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            const {
                x: n,
                y: r,
                placement: s,
                rects: o,
                platform: i,
                elements: l,
                middlewareData: a
            } = t, {
                element: c,
                padding: p = 0
            } = bn(e, t) || {};
            if (c == null) return {};
            const f = Ag(p),
                d = {
                    x: n,
                    y: r
                },
                y = Jc(s),
                w = Zc(y),
                v = await i.getDimensions(c),
                b = y === "y",
                m = b ? "top" : "left",
                h = b ? "bottom" : "right",
                g = b ? "clientHeight" : "clientWidth",
                E = o.reference[w] + o.reference[y] - d[y] - o.floating[w],
                C = d[y] - o.reference[y],
                j = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(c));
            let T = j ? j[g] : 0;
            (!T || !await (i.isElement == null ? void 0 : i.isElement(j))) && (T = l.floating[g] || o.floating[w]);
            const R = E / 2 - C / 2,
                B = T / 2 - v[w] / 2 - 1,
                I = rr(f[m], B),
                X = rr(f[h], B),
                O = I,
                U = T - v[w] - X,
                L = T / 2 - v[w] / 2 + R,
                G = $u(O, L, U),
                K = !a.arrow && Rs(s) != null && L !== G && o.reference[w] / 2 - (L < O ? I : X) - v[w] / 2 < 0,
                Z = K ? L < O ? L - O : L - U : 0;
            return {
                [y]: d[y] + Z,
                data: {
                    [y]: G,
                    centerOffset: L - G - Z,
                    ...K && {
                        alignmentOffset: Z
                    }
                },
                reset: K
            }
        }
    }),
    eb = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: s,
                    middlewareData: o,
                    rects: i,
                    initialPlacement: l,
                    platform: a,
                    elements: c
                } = t, {
                    mainAxis: p = !0,
                    crossAxis: f = !0,
                    fallbackPlacements: d,
                    fallbackStrategy: y = "bestFit",
                    fallbackAxisSideDirection: w = "none",
                    flipAlignment: v = !0,
                    ...b
                } = bn(e, t);
                if ((n = o.arrow) != null && n.alignmentOffset) return {};
                const m = Sn(s),
                    h = or(l),
                    g = Sn(l) === l,
                    E = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)),
                    C = d || (g || !v ? [ml(l)] : Gw(l)),
                    j = w !== "none";
                !d && j && C.push(...qw(l, v, w, E));
                const T = [l, ...C],
                    R = await Fo(t, b),
                    B = [];
                let I = ((r = o.flip) == null ? void 0 : r.overflows) || [];
                if (p && B.push(R[m]), f) {
                    const L = Kw(s, i, E);
                    B.push(R[L[0]], R[L[1]])
                }
                if (I = [...I, {
                        placement: s,
                        overflows: B
                    }], !B.every(L => L <= 0)) {
                    var X, O;
                    const L = (((X = o.flip) == null ? void 0 : X.index) || 0) + 1,
                        G = T[L];
                    if (G) return {
                        data: {
                            index: L,
                            overflows: I
                        },
                        reset: {
                            placement: G
                        }
                    };
                    let K = (O = I.filter(Z => Z.overflows[0] <= 0).sort((Z, k) => Z.overflows[1] - k.overflows[1])[0]) == null ? void 0 : O.placement;
                    if (!K) switch (y) {
                        case "bestFit":
                            {
                                var U;
                                const Z = (U = I.filter(k => {
                                    if (j) {
                                        const D = or(k.placement);
                                        return D === h || D === "y"
                                    }
                                    return !0
                                }).map(k => [k.placement, k.overflows.filter(D => D > 0).reduce((D, Q) => D + Q, 0)]).sort((k, D) => k[1] - D[1])[0]) == null ? void 0 : U[0];Z && (K = Z);
                                break
                            }
                        case "initialPlacement":
                            K = l;
                            break
                    }
                    if (s !== K) return {
                        reset: {
                            placement: K
                        }
                    }
                }
                return {}
            }
        }
    };

function Lf(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function Df(e) {
    return Ww.some(t => e[t] >= 0)
}
const tb = function(e) {
    return e === void 0 && (e = {}), {
        name: "hide",
        options: e,
        async fn(t) {
            const {
                rects: n
            } = t, {
                strategy: r = "referenceHidden",
                ...s
            } = bn(e, t);
            switch (r) {
                case "referenceHidden":
                    {
                        const o = await Fo(t, { ...s,
                                elementContext: "reference"
                            }),
                            i = Lf(o, n.reference);
                        return {
                            data: {
                                referenceHiddenOffsets: i,
                                referenceHidden: Df(i)
                            }
                        }
                    }
                case "escaped":
                    {
                        const o = await Fo(t, { ...s,
                                altBoundary: !0
                            }),
                            i = Lf(o, n.floating);
                        return {
                            data: {
                                escapedOffsets: i,
                                escaped: Df(i)
                            }
                        }
                    }
                default:
                    return {}
            }
        }
    }
};
async function nb(e, t) {
    const {
        placement: n,
        platform: r,
        elements: s
    } = e, o = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), i = Sn(n), l = Rs(n), a = or(n) === "y", c = ["left", "top"].includes(i) ? -1 : 1, p = o && a ? -1 : 1, f = bn(t, e);
    let {
        mainAxis: d,
        crossAxis: y,
        alignmentAxis: w
    } = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis
    };
    return l && typeof w == "number" && (y = l === "end" ? w * -1 : w), a ? {
        x: y * p,
        y: d * c
    } : {
        x: d * c,
        y: y * p
    }
}
const rb = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    x: s,
                    y: o,
                    placement: i,
                    middlewareData: l
                } = t, a = await nb(t, e);
                return i === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
                    x: s + a.x,
                    y: o + a.y,
                    data: { ...a,
                        placement: i
                    }
                }
            }
        }
    },
    sb = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: s
                } = t, {
                    mainAxis: o = !0,
                    crossAxis: i = !1,
                    limiter: l = {
                        fn: b => {
                            let {
                                x: m,
                                y: h
                            } = b;
                            return {
                                x: m,
                                y: h
                            }
                        }
                    },
                    ...a
                } = bn(e, t), c = {
                    x: n,
                    y: r
                }, p = await Fo(t, a), f = or(Sn(s)), d = Xc(f);
                let y = c[d],
                    w = c[f];
                if (o) {
                    const b = d === "y" ? "top" : "left",
                        m = d === "y" ? "bottom" : "right",
                        h = y + p[b],
                        g = y - p[m];
                    y = $u(h, y, g)
                }
                if (i) {
                    const b = f === "y" ? "top" : "left",
                        m = f === "y" ? "bottom" : "right",
                        h = w + p[b],
                        g = w - p[m];
                    w = $u(h, w, g)
                }
                const v = l.fn({ ...t,
                    [d]: y,
                    [f]: w
                });
                return { ...v,
                    data: {
                        x: v.x - n,
                        y: v.y - r,
                        enabled: {
                            [d]: o,
                            [f]: i
                        }
                    }
                }
            }
        }
    },
    ob = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                const {
                    x: n,
                    y: r,
                    placement: s,
                    rects: o,
                    middlewareData: i
                } = t, {
                    offset: l = 0,
                    mainAxis: a = !0,
                    crossAxis: c = !0
                } = bn(e, t), p = {
                    x: n,
                    y: r
                }, f = or(s), d = Xc(f);
                let y = p[d],
                    w = p[f];
                const v = bn(l, t),
                    b = typeof v == "number" ? {
                        mainAxis: v,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...v
                    };
                if (a) {
                    const g = d === "y" ? "height" : "width",
                        E = o.reference[d] - o.floating[g] + b.mainAxis,
                        C = o.reference[d] + o.reference[g] - b.mainAxis;
                    y < E ? y = E : y > C && (y = C)
                }
                if (c) {
                    var m, h;
                    const g = d === "y" ? "width" : "height",
                        E = ["top", "left"].includes(Sn(s)),
                        C = o.reference[f] - o.floating[g] + (E && ((m = i.offset) == null ? void 0 : m[f]) || 0) + (E ? 0 : b.crossAxis),
                        j = o.reference[f] + o.reference[g] + (E ? 0 : ((h = i.offset) == null ? void 0 : h[f]) || 0) - (E ? b.crossAxis : 0);
                    w < C ? w = C : w > j && (w = j)
                }
                return {
                    [d]: y,
                    [f]: w
                }
            }
        }
    },
    ib = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(t) {
                var n, r;
                const {
                    placement: s,
                    rects: o,
                    platform: i,
                    elements: l
                } = t, {
                    apply: a = () => {},
                    ...c
                } = bn(e, t), p = await Fo(t, c), f = Sn(s), d = Rs(s), y = or(s) === "y", {
                    width: w,
                    height: v
                } = o.floating;
                let b, m;
                f === "top" || f === "bottom" ? (b = f, m = d === (await (i.isRTL == null ? void 0 : i.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (m = f, b = d === "end" ? "top" : "bottom");
                const h = v - p.top - p.bottom,
                    g = w - p.left - p.right,
                    E = rr(v - p[b], h),
                    C = rr(w - p[m], g),
                    j = !t.middlewareData.shift;
                let T = E,
                    R = C;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (R = g), (r = t.middlewareData.shift) != null && r.enabled.y && (T = h), j && !d) {
                    const I = pt(p.left, 0),
                        X = pt(p.right, 0),
                        O = pt(p.top, 0),
                        U = pt(p.bottom, 0);
                    y ? R = w - 2 * (I !== 0 || X !== 0 ? I + X : pt(p.left, p.right)) : T = v - 2 * (O !== 0 || U !== 0 ? O + U : pt(p.top, p.bottom))
                }
                await a({ ...t,
                    availableWidth: R,
                    availableHeight: T
                });
                const B = await i.getDimensions(l.floating);
                return w !== B.width || v !== B.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function Wl() {
    return typeof window < "u"
}

function _s(e) {
    return Og(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function gt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function on(e) {
    var t;
    return (t = (Og(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function Og(e) {
    return Wl() ? e instanceof Node || e instanceof gt(e).Node : !1
}

function Vt(e) {
    return Wl() ? e instanceof Element || e instanceof gt(e).Element : !1
}

function sn(e) {
    return Wl() ? e instanceof HTMLElement || e instanceof gt(e).HTMLElement : !1
}

function If(e) {
    return !Wl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof gt(e).ShadowRoot
}

function Go(e) {
    const {
        overflow: t,
        overflowX: n,
        overflowY: r,
        display: s
    } = Ut(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(s)
}

function lb(e) {
    return ["table", "td", "th"].includes(_s(e))
}

function Hl(e) {
    return [":popover-open", ":modal"].some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    })
}

function ed(e) {
    const t = td(),
        n = Vt(e) ? Ut(e) : e;
    return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(r => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some(r => (n.contain || "").includes(r))
}

function ab(e) {
    let t = ir(e);
    for (; sn(t) && !Cs(t);) {
        if (ed(t)) return t;
        if (Hl(t)) return null;
        t = ir(t)
    }
    return null
}

function td() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}

function Cs(e) {
    return ["html", "body", "#document"].includes(_s(e))
}

function Ut(e) {
    return gt(e).getComputedStyle(e)
}

function Ql(e) {
    return Vt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function ir(e) {
    if (_s(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || If(e) && e.host || on(e);
    return If(t) ? t.host : t
}

function Fg(e) {
    const t = ir(e);
    return Cs(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : sn(t) && Go(t) ? t : Fg(t)
}

function Mo(e, t, n) {
    var r;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const s = Fg(e),
        o = s === ((r = e.ownerDocument) == null ? void 0 : r.body),
        i = gt(s);
    if (o) {
        const l = Uu(i);
        return t.concat(i, i.visualViewport || [], Go(s) ? s : [], l && n ? Mo(l) : [])
    }
    return t.concat(s, Mo(s, [], n))
}

function Uu(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function Mg(e) {
    const t = Ut(e);
    let n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0;
    const s = sn(e),
        o = s ? e.offsetWidth : n,
        i = s ? e.offsetHeight : r,
        l = hl(n) !== o || hl(r) !== i;
    return l && (n = o, r = i), {
        width: n,
        height: r,
        $: l
    }
}

function nd(e) {
    return Vt(e) ? e : e.contextElement
}

function ss(e) {
    const t = nd(e);
    if (!sn(t)) return sr(1);
    const n = t.getBoundingClientRect(),
        {
            width: r,
            height: s,
            $: o
        } = Mg(t);
    let i = (o ? hl(n.width) : n.width) / r,
        l = (o ? hl(n.height) : n.height) / s;
    return (!i || !Number.isFinite(i)) && (i = 1), (!l || !Number.isFinite(l)) && (l = 1), {
        x: i,
        y: l
    }
}
const ub = sr(0);

function Lg(e) {
    const t = gt(e);
    return !td() || !t.visualViewport ? ub : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function cb(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== gt(e) ? !1 : t
}

function Tr(e, t, n, r) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const s = e.getBoundingClientRect(),
        o = nd(e);
    let i = sr(1);
    t && (r ? Vt(r) && (i = ss(r)) : i = ss(e));
    const l = cb(o, n, r) ? Lg(o) : sr(0);
    let a = (s.left + l.x) / i.x,
        c = (s.top + l.y) / i.y,
        p = s.width / i.x,
        f = s.height / i.y;
    if (o) {
        const d = gt(o),
            y = r && Vt(r) ? gt(r) : r;
        let w = d,
            v = Uu(w);
        for (; v && r && y !== w;) {
            const b = ss(v),
                m = v.getBoundingClientRect(),
                h = Ut(v),
                g = m.left + (v.clientLeft + parseFloat(h.paddingLeft)) * b.x,
                E = m.top + (v.clientTop + parseFloat(h.paddingTop)) * b.y;
            a *= b.x, c *= b.y, p *= b.x, f *= b.y, a += g, c += E, w = gt(v), v = Uu(w)
        }
    }
    return gl({
        width: p,
        height: f,
        x: a,
        y: c
    })
}

function db(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: r,
        strategy: s
    } = e;
    const o = s === "fixed",
        i = on(r),
        l = t ? Hl(t.floating) : !1;
    if (r === i || l && o) return n;
    let a = {
            scrollLeft: 0,
            scrollTop: 0
        },
        c = sr(1);
    const p = sr(0),
        f = sn(r);
    if ((f || !f && !o) && ((_s(r) !== "body" || Go(i)) && (a = Ql(r)), sn(r))) {
        const d = Tr(r);
        c = ss(r), p.x = d.x + r.clientLeft, p.y = d.y + r.clientTop
    }
    return {
        width: n.width * c.x,
        height: n.height * c.y,
        x: n.x * c.x - a.scrollLeft * c.x + p.x,
        y: n.y * c.y - a.scrollTop * c.y + p.y
    }
}

function fb(e) {
    return Array.from(e.getClientRects())
}

function Bu(e, t) {
    const n = Ql(e).scrollLeft;
    return t ? t.left + n : Tr(on(e)).left + n
}

function pb(e) {
    const t = on(e),
        n = Ql(e),
        r = e.ownerDocument.body,
        s = pt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
        o = pt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let i = -n.scrollLeft + Bu(e);
    const l = -n.scrollTop;
    return Ut(r).direction === "rtl" && (i += pt(t.clientWidth, r.clientWidth) - s), {
        width: s,
        height: o,
        x: i,
        y: l
    }
}

function hb(e, t) {
    const n = gt(e),
        r = on(e),
        s = n.visualViewport;
    let o = r.clientWidth,
        i = r.clientHeight,
        l = 0,
        a = 0;
    if (s) {
        o = s.width, i = s.height;
        const c = td();
        (!c || c && t === "fixed") && (l = s.offsetLeft, a = s.offsetTop)
    }
    return {
        width: o,
        height: i,
        x: l,
        y: a
    }
}

function mb(e, t) {
    const n = Tr(e, !0, t === "fixed"),
        r = n.top + e.clientTop,
        s = n.left + e.clientLeft,
        o = sn(e) ? ss(e) : sr(1),
        i = e.clientWidth * o.x,
        l = e.clientHeight * o.y,
        a = s * o.x,
        c = r * o.y;
    return {
        width: i,
        height: l,
        x: a,
        y: c
    }
}

function zf(e, t, n) {
    let r;
    if (t === "viewport") r = hb(e, n);
    else if (t === "document") r = pb(on(e));
    else if (Vt(t)) r = mb(t, n);
    else {
        const s = Lg(e);
        r = { ...t,
            x: t.x - s.x,
            y: t.y - s.y
        }
    }
    return gl(r)
}

function Dg(e, t) {
    const n = ir(e);
    return n === t || !Vt(n) || Cs(n) ? !1 : Ut(n).position === "fixed" || Dg(n, t)
}

function gb(e, t) {
    const n = t.get(e);
    if (n) return n;
    let r = Mo(e, [], !1).filter(l => Vt(l) && _s(l) !== "body"),
        s = null;
    const o = Ut(e).position === "fixed";
    let i = o ? ir(e) : e;
    for (; Vt(i) && !Cs(i);) {
        const l = Ut(i),
            a = ed(i);
        !a && l.position === "fixed" && (s = null), (o ? !a && !s : !a && l.position === "static" && !!s && ["absolute", "fixed"].includes(s.position) || Go(i) && !a && Dg(e, i)) ? r = r.filter(p => p !== i) : s = l, i = ir(i)
    }
    return t.set(e, r), r
}

function vb(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: r,
        strategy: s
    } = e;
    const i = [...n === "clippingAncestors" ? Hl(t) ? [] : gb(t, this._c) : [].concat(n), r],
        l = i[0],
        a = i.reduce((c, p) => {
            const f = zf(t, p, s);
            return c.top = pt(f.top, c.top), c.right = rr(f.right, c.right), c.bottom = rr(f.bottom, c.bottom), c.left = pt(f.left, c.left), c
        }, zf(t, l, s));
    return {
        width: a.right - a.left,
        height: a.bottom - a.top,
        x: a.left,
        y: a.top
    }
}

function yb(e) {
    const {
        width: t,
        height: n
    } = Mg(e);
    return {
        width: t,
        height: n
    }
}

function xb(e, t, n) {
    const r = sn(t),
        s = on(t),
        o = n === "fixed",
        i = Tr(e, !0, o, t);
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const a = sr(0);
    if (r || !r && !o)
        if ((_s(t) !== "body" || Go(s)) && (l = Ql(t)), r) {
            const y = Tr(t, !0, o, t);
            a.x = y.x + t.clientLeft, a.y = y.y + t.clientTop
        } else s && (a.x = Bu(s));
    let c = 0,
        p = 0;
    if (s && !r && !o) {
        const y = s.getBoundingClientRect();
        p = y.top + l.scrollTop, c = y.left + l.scrollLeft - Bu(s, y)
    }
    const f = i.left + l.scrollLeft - a.x - c,
        d = i.top + l.scrollTop - a.y - p;
    return {
        x: f,
        y: d,
        width: i.width,
        height: i.height
    }
}

function Fa(e) {
    return Ut(e).position === "static"
}

function $f(e, t) {
    if (!sn(e) || Ut(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return on(e) === n && (n = n.ownerDocument.body), n
}

function Ig(e, t) {
    const n = gt(e);
    if (Hl(e)) return n;
    if (!sn(e)) {
        let s = ir(e);
        for (; s && !Cs(s);) {
            if (Vt(s) && !Fa(s)) return s;
            s = ir(s)
        }
        return n
    }
    let r = $f(e, t);
    for (; r && lb(r) && Fa(r);) r = $f(r, t);
    return r && Cs(r) && Fa(r) && !ed(r) ? n : r || ab(e) || n
}
const wb = async function(e) {
    const t = this.getOffsetParent || Ig,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: xb(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};

function bb(e) {
    return Ut(e).direction === "rtl"
}
const Sb = {
    convertOffsetParentRelativeRectToViewportRelativeRect: db,
    getDocumentElement: on,
    getClippingRect: vb,
    getOffsetParent: Ig,
    getElementRects: wb,
    getClientRects: fb,
    getDimensions: yb,
    getScale: ss,
    isElement: Vt,
    isRTL: bb
};

function Eb(e, t) {
    let n = null,
        r;
    const s = on(e);

    function o() {
        var l;
        clearTimeout(r), (l = n) == null || l.disconnect(), n = null
    }

    function i(l, a) {
        l === void 0 && (l = !1), a === void 0 && (a = 1), o();
        const {
            left: c,
            top: p,
            width: f,
            height: d
        } = e.getBoundingClientRect();
        if (l || t(), !f || !d) return;
        const y = Ci(p),
            w = Ci(s.clientWidth - (c + f)),
            v = Ci(s.clientHeight - (p + d)),
            b = Ci(c),
            h = {
                rootMargin: -y + "px " + -w + "px " + -v + "px " + -b + "px",
                threshold: pt(0, rr(1, a)) || 1
            };
        let g = !0;

        function E(C) {
            const j = C[0].intersectionRatio;
            if (j !== a) {
                if (!g) return i();
                j ? i(!1, j) : r = setTimeout(() => {
                    i(!1, 1e-7)
                }, 1e3)
            }
            g = !1
        }
        try {
            n = new IntersectionObserver(E, { ...h,
                root: s.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(E, h)
        }
        n.observe(e)
    }
    return i(!0), o
}

function Cb(e, t, n, r) {
    r === void 0 && (r = {});
    const {
        ancestorScroll: s = !0,
        ancestorResize: o = !0,
        elementResize: i = typeof ResizeObserver == "function",
        layoutShift: l = typeof IntersectionObserver == "function",
        animationFrame: a = !1
    } = r, c = nd(e), p = s || o ? [...c ? Mo(c) : [], ...Mo(t)] : [];
    p.forEach(m => {
        s && m.addEventListener("scroll", n, {
            passive: !0
        }), o && m.addEventListener("resize", n)
    });
    const f = c && l ? Eb(c, n) : null;
    let d = -1,
        y = null;
    i && (y = new ResizeObserver(m => {
        let [h] = m;
        h && h.target === c && y && (y.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
            var g;
            (g = y) == null || g.observe(t)
        })), n()
    }), c && !a && y.observe(c), y.observe(t));
    let w, v = a ? Tr(e) : null;
    a && b();

    function b() {
        const m = Tr(e);
        v && (m.x !== v.x || m.y !== v.y || m.width !== v.width || m.height !== v.height) && n(), v = m, w = requestAnimationFrame(b)
    }
    return n(), () => {
        var m;
        p.forEach(h => {
            s && h.removeEventListener("scroll", n), o && h.removeEventListener("resize", n)
        }), f == null || f(), (m = y) == null || m.disconnect(), y = null, a && cancelAnimationFrame(w)
    }
}
const Nb = rb,
    kb = sb,
    jb = eb,
    Pb = ib,
    Tb = tb,
    Vf = Jw,
    Rb = ob,
    _b = (e, t, n) => {
        const r = new Map,
            s = {
                platform: Sb,
                ...n
            },
            o = { ...s.platform,
                _c: r
            };
        return Zw(e, t, { ...s,
            platform: o
        })
    };
var Vi = typeof document < "u" ? x.useLayoutEffect : x.useEffect;

function vl(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, r, s;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (r = n; r-- !== 0;)
                if (!vl(e[r], t[r])) return !1;
            return !0
        }
        if (s = Object.keys(e), n = s.length, n !== Object.keys(t).length) return !1;
        for (r = n; r-- !== 0;)
            if (!{}.hasOwnProperty.call(t, s[r])) return !1;
        for (r = n; r-- !== 0;) {
            const o = s[r];
            if (!(o === "_owner" && e.$$typeof) && !vl(e[o], t[o])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function zg(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function Uf(e, t) {
    const n = zg(e);
    return Math.round(t * n) / n
}

function Ma(e) {
    const t = x.useRef(e);
    return Vi(() => {
        t.current = e
    }), t
}

function Ab(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: r = [],
        platform: s,
        elements: {
            reference: o,
            floating: i
        } = {},
        transform: l = !0,
        whileElementsMounted: a,
        open: c
    } = e, [p, f] = x.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [d, y] = x.useState(r);
    vl(d, r) || y(r);
    const [w, v] = x.useState(null), [b, m] = x.useState(null), h = x.useCallback(k => {
        k !== j.current && (j.current = k, v(k))
    }, []), g = x.useCallback(k => {
        k !== T.current && (T.current = k, m(k))
    }, []), E = o || w, C = i || b, j = x.useRef(null), T = x.useRef(null), R = x.useRef(p), B = a != null, I = Ma(a), X = Ma(s), O = Ma(c), U = x.useCallback(() => {
        if (!j.current || !T.current) return;
        const k = {
            placement: t,
            strategy: n,
            middleware: d
        };
        X.current && (k.platform = X.current), _b(j.current, T.current, k).then(D => {
            const Q = { ...D,
                isPositioned: O.current !== !1
            };
            L.current && !vl(R.current, Q) && (R.current = Q, Ko.flushSync(() => {
                f(Q)
            }))
        })
    }, [d, t, n, X, O]);
    Vi(() => {
        c === !1 && R.current.isPositioned && (R.current.isPositioned = !1, f(k => ({ ...k,
            isPositioned: !1
        })))
    }, [c]);
    const L = x.useRef(!1);
    Vi(() => (L.current = !0, () => {
        L.current = !1
    }), []), Vi(() => {
        if (E && (j.current = E), C && (T.current = C), E && C) {
            if (I.current) return I.current(E, C, U);
            U()
        }
    }, [E, C, U, I, B]);
    const G = x.useMemo(() => ({
            reference: j,
            floating: T,
            setReference: h,
            setFloating: g
        }), [h, g]),
        K = x.useMemo(() => ({
            reference: E,
            floating: C
        }), [E, C]),
        Z = x.useMemo(() => {
            const k = {
                position: n,
                left: 0,
                top: 0
            };
            if (!K.floating) return k;
            const D = Uf(K.floating, p.x),
                Q = Uf(K.floating, p.y);
            return l ? { ...k,
                transform: "translate(" + D + "px, " + Q + "px)",
                ...zg(K.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: n,
                left: D,
                top: Q
            }
        }, [n, l, K.floating, p.x, p.y]);
    return x.useMemo(() => ({ ...p,
        update: U,
        refs: G,
        elements: K,
        floatingStyles: Z
    }), [p, U, G, K, Z])
}
const Ob = e => {
        function t(n) {
            return {}.hasOwnProperty.call(n, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(n) {
                const {
                    element: r,
                    padding: s
                } = typeof e == "function" ? e(n) : e;
                return r && t(r) ? r.current != null ? Vf({
                    element: r.current,
                    padding: s
                }).fn(n) : {} : r ? Vf({
                    element: r,
                    padding: s
                }).fn(n) : {}
            }
        }
    },
    Fb = (e, t) => ({ ...Nb(e),
        options: [e, t]
    }),
    Mb = (e, t) => ({ ...kb(e),
        options: [e, t]
    }),
    Lb = (e, t) => ({ ...Rb(e),
        options: [e, t]
    }),
    Db = (e, t) => ({ ...jb(e),
        options: [e, t]
    }),
    Ib = (e, t) => ({ ...Pb(e),
        options: [e, t]
    }),
    zb = (e, t) => ({ ...Tb(e),
        options: [e, t]
    }),
    $b = (e, t) => ({ ...Ob(e),
        options: [e, t]
    });
var Vb = "Arrow",
    $g = x.forwardRef((e, t) => {
        const {
            children: n,
            width: r = 10,
            height: s = 5,
            ...o
        } = e;
        return u.jsx(tt.svg, { ...o,
            ref: t,
            width: r,
            height: s,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : u.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
$g.displayName = Vb;
var Ub = $g;

function Bb(e, t = []) {
    let n = [];

    function r(o, i) {
        const l = x.createContext(i),
            a = n.length;
        n = [...n, i];

        function c(f) {
            const {
                scope: d,
                children: y,
                ...w
            } = f, v = (d == null ? void 0 : d[e][a]) || l, b = x.useMemo(() => w, Object.values(w));
            return u.jsx(v.Provider, {
                value: b,
                children: y
            })
        }

        function p(f, d) {
            const y = (d == null ? void 0 : d[e][a]) || l,
                w = x.useContext(y);
            if (w) return w;
            if (i !== void 0) return i;
            throw new Error(`\`${f}\` must be used within \`${o}\``)
        }
        return c.displayName = o + "Provider", [c, p]
    }
    const s = () => {
        const o = n.map(i => x.createContext(i));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || o;
            return x.useMemo(() => ({
                [`__scope${e}`]: { ...l,
                    [e]: a
                }
            }), [l, a])
        }
    };
    return s.scopeName = e, [r, Wb(s, ...t)]
}

function Wb(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const r = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(o) {
            const i = r.reduce((l, {
                useScope: a,
                scopeName: c
            }) => {
                const f = a(o)[`__scope${c}`];
                return { ...l,
                    ...f
                }
            }, {});
            return x.useMemo(() => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    };
    return n.scopeName = t.scopeName, n
}

function Hb(e) {
    const [t, n] = x.useState(void 0);
    return Pr(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(s => {
                if (!Array.isArray(s) || !s.length) return;
                const o = s[0];
                let i, l;
                if ("borderBoxSize" in o) {
                    const a = o.borderBoxSize,
                        c = Array.isArray(a) ? a[0] : a;
                    i = c.inlineSize, l = c.blockSize
                } else i = e.offsetWidth, l = e.offsetHeight;
                n({
                    width: i,
                    height: l
                })
            });
            return r.observe(e, {
                box: "border-box"
            }), () => r.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var Vg = "Popper",
    [Ug, Bg] = Bb(Vg),
    [jC, Wg] = Ug(Vg),
    Hg = "PopperAnchor",
    Qg = x.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            virtualRef: r,
            ...s
        } = e, o = Wg(Hg, n), i = x.useRef(null), l = $t(t, i);
        return x.useEffect(() => {
            o.onAnchorChange((r == null ? void 0 : r.current) || i.current)
        }), r ? null : u.jsx(tt.div, { ...s,
            ref: l
        })
    });
Qg.displayName = Hg;
var rd = "PopperContent",
    [Qb, Kb] = Ug(rd),
    Kg = x.forwardRef((e, t) => {
        var nt, wt, Tt, Bt, cr, Cn;
        const {
            __scopePopper: n,
            side: r = "bottom",
            sideOffset: s = 0,
            align: o = "center",
            alignOffset: i = 0,
            arrowPadding: l = 0,
            avoidCollisions: a = !0,
            collisionBoundary: c = [],
            collisionPadding: p = 0,
            sticky: f = "partial",
            hideWhenDetached: d = !1,
            updatePositionStrategy: y = "optimized",
            onPlaced: w,
            ...v
        } = e, b = Wg(rd, n), [m, h] = x.useState(null), g = $t(t, Wt => h(Wt)), [E, C] = x.useState(null), j = Hb(E), T = (j == null ? void 0 : j.width) ? ? 0, R = (j == null ? void 0 : j.height) ? ? 0, B = r + (o !== "center" ? "-" + o : ""), I = typeof p == "number" ? p : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...p
        }, X = Array.isArray(c) ? c : [c], O = X.length > 0, U = {
            padding: I,
            boundary: X.filter(Yb),
            altBoundary: O
        }, {
            refs: L,
            floatingStyles: G,
            placement: K,
            isPositioned: Z,
            middlewareData: k
        } = Ab({
            strategy: "fixed",
            placement: B,
            whileElementsMounted: (...Wt) => Cb(...Wt, {
                animationFrame: y === "always"
            }),
            elements: {
                reference: b.anchor
            },
            middleware: [Fb({
                mainAxis: s + R,
                alignmentAxis: i
            }), a && Mb({
                mainAxis: !0,
                crossAxis: !1,
                limiter: f === "partial" ? Lb() : void 0,
                ...U
            }), a && Db({ ...U
            }), Ib({ ...U,
                apply: ({
                    elements: Wt,
                    rects: Nn,
                    availableWidth: Os,
                    availableHeight: ln
                }) => {
                    const {
                        width: Zo,
                        height: S
                    } = Nn.reference, N = Wt.floating.style;
                    N.setProperty("--radix-popper-available-width", `${Os}px`), N.setProperty("--radix-popper-available-height", `${ln}px`), N.setProperty("--radix-popper-anchor-width", `${Zo}px`), N.setProperty("--radix-popper-anchor-height", `${S}px`)
                }
            }), E && $b({
                element: E,
                padding: l
            }), qb({
                arrowWidth: T,
                arrowHeight: R
            }), d && zb({
                strategy: "referenceHidden",
                ...U
            })]
        }), [D, Q] = qg(K), W = rn(w);
        Pr(() => {
            Z && (W == null || W())
        }, [Z, W]);
        const Y = (nt = k.arrow) == null ? void 0 : nt.x,
            re = (wt = k.arrow) == null ? void 0 : wt.y,
            ce = ((Tt = k.arrow) == null ? void 0 : Tt.centerOffset) !== 0,
            [Ke, oe] = x.useState();
        return Pr(() => {
            m && oe(window.getComputedStyle(m).zIndex)
        }, [m]), u.jsx("div", {
            ref: L.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...G,
                transform: Z ? G.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: Ke,
                "--radix-popper-transform-origin": [(Bt = k.transformOrigin) == null ? void 0 : Bt.x, (cr = k.transformOrigin) == null ? void 0 : cr.y].join(" "),
                ...((Cn = k.hide) == null ? void 0 : Cn.referenceHidden) && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: u.jsx(Qb, {
                scope: n,
                placedSide: D,
                onArrowChange: C,
                arrowX: Y,
                arrowY: re,
                shouldHideArrow: ce,
                children: u.jsx(tt.div, {
                    "data-side": D,
                    "data-align": Q,
                    ...v,
                    ref: g,
                    style: { ...v.style,
                        animation: Z ? void 0 : "none"
                    }
                })
            })
        })
    });
Kg.displayName = rd;
var Gg = "PopperArrow",
    Gb = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    Yg = x.forwardRef(function(t, n) {
        const {
            __scopePopper: r,
            ...s
        } = t, o = Kb(Gg, r), i = Gb[o.placedSide];
        return u.jsx("span", {
            ref: o.onArrowChange,
            style: {
                position: "absolute",
                left: o.arrowX,
                top: o.arrowY,
                [i]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[o.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[o.placedSide],
                visibility: o.shouldHideArrow ? "hidden" : void 0
            },
            children: u.jsx(Ub, { ...s,
                ref: n,
                style: { ...s.style,
                    display: "block"
                }
            })
        })
    });
Yg.displayName = Gg;

function Yb(e) {
    return e !== null
}
var qb = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var b, m, h;
        const {
            placement: n,
            rects: r,
            middlewareData: s
        } = t, i = ((b = s.arrow) == null ? void 0 : b.centerOffset) !== 0, l = i ? 0 : e.arrowWidth, a = i ? 0 : e.arrowHeight, [c, p] = qg(n), f = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[p], d = (((m = s.arrow) == null ? void 0 : m.x) ? ? 0) + l / 2, y = (((h = s.arrow) == null ? void 0 : h.y) ? ? 0) + a / 2;
        let w = "",
            v = "";
        return c === "bottom" ? (w = i ? f : `${d}px`, v = `${-a}px`) : c === "top" ? (w = i ? f : `${d}px`, v = `${r.floating.height+a}px`) : c === "right" ? (w = `${-a}px`, v = i ? f : `${y}px`) : c === "left" && (w = `${r.floating.width+a}px`, v = i ? f : `${y}px`), {
            data: {
                x: w,
                y: v
            }
        }
    }
});

function qg(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n]
}
var Xb = Qg,
    Zb = Kg,
    Jb = Yg,
    [Kl, PC] = Vm("Tooltip", [Bg]),
    sd = Bg(),
    Xg = "TooltipProvider",
    eS = 700,
    Bf = "tooltip.open",
    [tS, Zg] = Kl(Xg),
    Jg = e => {
        const {
            __scopeTooltip: t,
            delayDuration: n = eS,
            skipDelayDuration: r = 300,
            disableHoverableContent: s = !1,
            children: o
        } = e, [i, l] = x.useState(!0), a = x.useRef(!1), c = x.useRef(0);
        return x.useEffect(() => {
            const p = c.current;
            return () => window.clearTimeout(p)
        }, []), u.jsx(tS, {
            scope: t,
            isOpenDelayed: i,
            delayDuration: n,
            onOpen: x.useCallback(() => {
                window.clearTimeout(c.current), l(!1)
            }, []),
            onClose: x.useCallback(() => {
                window.clearTimeout(c.current), c.current = window.setTimeout(() => l(!0), r)
            }, [r]),
            isPointerInTransitRef: a,
            onPointerInTransitChange: x.useCallback(p => {
                a.current = p
            }, []),
            disableHoverableContent: s,
            children: o
        })
    };
Jg.displayName = Xg;
var ev = "Tooltip",
    [TC, Gl] = Kl(ev),
    Wu = "TooltipTrigger",
    nS = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, s = Gl(Wu, n), o = Zg(Wu, n), i = sd(n), l = x.useRef(null), a = $t(t, l, s.onTriggerChange), c = x.useRef(!1), p = x.useRef(!1), f = x.useCallback(() => c.current = !1, []);
        return x.useEffect(() => () => document.removeEventListener("pointerup", f), [f]), u.jsx(Xb, {
            asChild: !0,
            ...i,
            children: u.jsx(tt.button, {
                "aria-describedby": s.open ? s.contentId : void 0,
                "data-state": s.stateAttribute,
                ...r,
                ref: a,
                onPointerMove: Fe(e.onPointerMove, d => {
                    d.pointerType !== "touch" && !p.current && !o.isPointerInTransitRef.current && (s.onTriggerEnter(), p.current = !0)
                }),
                onPointerLeave: Fe(e.onPointerLeave, () => {
                    s.onTriggerLeave(), p.current = !1
                }),
                onPointerDown: Fe(e.onPointerDown, () => {
                    c.current = !0, document.addEventListener("pointerup", f, {
                        once: !0
                    })
                }),
                onFocus: Fe(e.onFocus, () => {
                    c.current || s.onOpen()
                }),
                onBlur: Fe(e.onBlur, s.onClose),
                onClick: Fe(e.onClick, s.onClose)
            })
        })
    });
nS.displayName = Wu;
var rS = "TooltipPortal",
    [RC, sS] = Kl(rS, {
        forceMount: void 0
    }),
    Ns = "TooltipContent",
    tv = x.forwardRef((e, t) => {
        const n = sS(Ns, e.__scopeTooltip),
            {
                forceMount: r = n.forceMount,
                side: s = "top",
                ...o
            } = e,
            i = Gl(Ns, e.__scopeTooltip);
        return u.jsx(Hc, {
            present: r || i.open,
            children: i.disableHoverableContent ? u.jsx(nv, {
                side: s,
                ...o,
                ref: t
            }) : u.jsx(oS, {
                side: s,
                ...o,
                ref: t
            })
        })
    }),
    oS = x.forwardRef((e, t) => {
        const n = Gl(Ns, e.__scopeTooltip),
            r = Zg(Ns, e.__scopeTooltip),
            s = x.useRef(null),
            o = $t(t, s),
            [i, l] = x.useState(null),
            {
                trigger: a,
                onClose: c
            } = n,
            p = s.current,
            {
                onPointerInTransitChange: f
            } = r,
            d = x.useCallback(() => {
                l(null), f(!1)
            }, [f]),
            y = x.useCallback((w, v) => {
                const b = w.currentTarget,
                    m = {
                        x: w.clientX,
                        y: w.clientY
                    },
                    h = uS(m, b.getBoundingClientRect()),
                    g = cS(m, h),
                    E = dS(v.getBoundingClientRect()),
                    C = pS([...g, ...E]);
                l(C), f(!0)
            }, [f]);
        return x.useEffect(() => () => d(), [d]), x.useEffect(() => {
            if (a && p) {
                const w = b => y(b, p),
                    v = b => y(b, a);
                return a.addEventListener("pointerleave", w), p.addEventListener("pointerleave", v), () => {
                    a.removeEventListener("pointerleave", w), p.removeEventListener("pointerleave", v)
                }
            }
        }, [a, p, y, d]), x.useEffect(() => {
            if (i) {
                const w = v => {
                    const b = v.target,
                        m = {
                            x: v.clientX,
                            y: v.clientY
                        },
                        h = (a == null ? void 0 : a.contains(b)) || (p == null ? void 0 : p.contains(b)),
                        g = !fS(m, i);
                    h ? d() : g && (d(), c())
                };
                return document.addEventListener("pointermove", w), () => document.removeEventListener("pointermove", w)
            }
        }, [a, p, i, c, d]), u.jsx(nv, { ...e,
            ref: o
        })
    }),
    [iS, lS] = Kl(ev, {
        isInside: !1
    }),
    nv = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            children: r,
            "aria-label": s,
            onEscapeKeyDown: o,
            onPointerDownOutside: i,
            ...l
        } = e, a = Gl(Ns, n), c = sd(n), {
            onClose: p
        } = a;
        return x.useEffect(() => (document.addEventListener(Bf, p), () => document.removeEventListener(Bf, p)), [p]), x.useEffect(() => {
            if (a.trigger) {
                const f = d => {
                    const y = d.target;
                    y != null && y.contains(a.trigger) && p()
                };
                return window.addEventListener("scroll", f, {
                    capture: !0
                }), () => window.removeEventListener("scroll", f, {
                    capture: !0
                })
            }
        }, [a.trigger, p]), u.jsx(Wc, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: i,
            onFocusOutside: f => f.preventDefault(),
            onDismiss: p,
            children: u.jsxs(Zb, {
                "data-state": a.stateAttribute,
                ...c,
                ...l,
                ref: t,
                style: { ...l.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [u.jsx($m, {
                    children: r
                }), u.jsx(iS, {
                    scope: n,
                    isInside: !0,
                    children: u.jsx(Zx, {
                        id: a.contentId,
                        role: "tooltip",
                        children: s || r
                    })
                })]
            })
        })
    });
tv.displayName = Ns;
var rv = "TooltipArrow",
    aS = x.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...r
        } = e, s = sd(n);
        return lS(rv, n).isInside ? null : u.jsx(Jb, { ...s,
            ...r,
            ref: t
        })
    });
aS.displayName = rv;

function uS(e, t) {
    const n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        s = Math.abs(t.right - e.x),
        o = Math.abs(t.left - e.x);
    switch (Math.min(n, r, s, o)) {
        case o:
            return "left";
        case s:
            return "right";
        case n:
            return "top";
        case r:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function cS(e, t, n = 5) {
    const r = [];
    switch (t) {
        case "top":
            r.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "bottom":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case "left":
            r.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "right":
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            });
            break
    }
    return r
}

function dS(e) {
    const {
        top: t,
        right: n,
        bottom: r,
        left: s
    } = e;
    return [{
        x: s,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: s,
        y: r
    }]
}

function fS(e, t) {
    const {
        x: n,
        y: r
    } = e;
    let s = !1;
    for (let o = 0, i = t.length - 1; o < t.length; i = o++) {
        const l = t[o].x,
            a = t[o].y,
            c = t[i].x,
            p = t[i].y;
        a > r != p > r && n < (c - l) * (r - a) / (p - a) + l && (s = !s)
    }
    return s
}

function pS(e) {
    const t = e.slice();
    return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), hS(t)
}

function hS(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const s = e[r];
        for (; t.length >= 2;) {
            const o = t[t.length - 1],
                i = t[t.length - 2];
            if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) t.pop();
            else break
        }
        t.push(s)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const s = e[r];
        for (; n.length >= 2;) {
            const o = n[n.length - 1],
                i = n[n.length - 2];
            if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) n.pop();
            else break
        }
        n.push(s)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var mS = Jg,
    sv = tv;
const gS = mS,
    vS = x.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, r) => u.jsx(sv, {
        ref: r,
        sideOffset: t,
        className: Te("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
        ...n
    }));
vS.displayName = sv.displayName;
var Yl = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    ql = typeof window > "u" || "Deno" in globalThis;

function At() {}

function yS(e, t) {
    return typeof e == "function" ? e(t) : e
}

function xS(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function wS(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}

function Wf(e, t) {
    return typeof e == "function" ? e(t) : e
}

function bS(e, t) {
    return typeof e == "function" ? e(t) : e
}

function Hf(e, t) {
    const {
        type: n = "all",
        exact: r,
        fetchStatus: s,
        predicate: o,
        queryKey: i,
        stale: l
    } = e;
    if (i) {
        if (r) {
            if (t.queryHash !== od(i, t.options)) return !1
        } else if (!Do(t.queryKey, i)) return !1
    }
    if (n !== "all") {
        const a = t.isActive();
        if (n === "active" && !a || n === "inactive" && a) return !1
    }
    return !(typeof l == "boolean" && t.isStale() !== l || s && s !== t.state.fetchStatus || o && !o(t))
}

function Qf(e, t) {
    const {
        exact: n,
        status: r,
        predicate: s,
        mutationKey: o
    } = e;
    if (o) {
        if (!t.options.mutationKey) return !1;
        if (n) {
            if (Lo(t.options.mutationKey) !== Lo(o)) return !1
        } else if (!Do(t.options.mutationKey, o)) return !1
    }
    return !(r && t.state.status !== r || s && !s(t))
}

function od(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Lo)(e)
}

function Lo(e) {
    return JSON.stringify(e, (t, n) => Hu(n) ? Object.keys(n).sort().reduce((r, s) => (r[s] = n[s], r), {}) : n)
}

function Do(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? !Object.keys(t).some(n => !Do(e[n], t[n])) : !1
}

function ov(e, t) {
    if (e === t) return e;
    const n = Kf(e) && Kf(t);
    if (n || Hu(e) && Hu(t)) {
        const r = n ? e : Object.keys(e),
            s = r.length,
            o = n ? t : Object.keys(t),
            i = o.length,
            l = n ? [] : {};
        let a = 0;
        for (let c = 0; c < i; c++) {
            const p = n ? c : o[c];
            (!n && r.includes(p) || n) && e[p] === void 0 && t[p] === void 0 ? (l[p] = void 0, a++) : (l[p] = ov(e[p], t[p]), l[p] === e[p] && e[p] !== void 0 && a++)
        }
        return s === i && a === s ? e : l
    }
    return t
}

function Kf(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function Hu(e) {
    if (!Gf(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(!Gf(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function Gf(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function SS(e) {
    return new Promise(t => {
        setTimeout(t, e)
    })
}

function ES(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? ov(e, t) : t
}

function CS(e, t, n = 0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}

function NS(e, t, n = 0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var id = Symbol();

function iv(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === id ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var vr, Dn, ls, gp, kS = (gp = class extends Yl {
        constructor() {
            super();
            le(this, vr);
            le(this, Dn);
            le(this, ls);
            ne(this, ls, t => {
                if (!ql && window.addEventListener) {
                    const n = () => t();
                    return window.addEventListener("visibilitychange", n, !1), () => {
                        window.removeEventListener("visibilitychange", n)
                    }
                }
            })
        }
        onSubscribe() {
            _(this, Dn) || this.setEventListener(_(this, ls))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = _(this, Dn)) == null || t.call(this), ne(this, Dn, void 0))
        }
        setEventListener(t) {
            var n;
            ne(this, ls, t), (n = _(this, Dn)) == null || n.call(this), ne(this, Dn, t(r => {
                typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
            }))
        }
        setFocused(t) {
            _(this, vr) !== t && (ne(this, vr, t), this.onFocus())
        }
        onFocus() {
            const t = this.isFocused();
            this.listeners.forEach(n => {
                n(t)
            })
        }
        isFocused() {
            var t;
            return typeof _(this, vr) == "boolean" ? _(this, vr) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
        }
    }, vr = new WeakMap, Dn = new WeakMap, ls = new WeakMap, gp),
    lv = new kS,
    as, In, us, vp, jS = (vp = class extends Yl {
        constructor() {
            super();
            le(this, as, !0);
            le(this, In);
            le(this, us);
            ne(this, us, t => {
                if (!ql && window.addEventListener) {
                    const n = () => t(!0),
                        r = () => t(!1);
                    return window.addEventListener("online", n, !1), window.addEventListener("offline", r, !1), () => {
                        window.removeEventListener("online", n), window.removeEventListener("offline", r)
                    }
                }
            })
        }
        onSubscribe() {
            _(this, In) || this.setEventListener(_(this, us))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = _(this, In)) == null || t.call(this), ne(this, In, void 0))
        }
        setEventListener(t) {
            var n;
            ne(this, us, t), (n = _(this, In)) == null || n.call(this), ne(this, In, t(this.setOnline.bind(this)))
        }
        setOnline(t) {
            _(this, as) !== t && (ne(this, as, t), this.listeners.forEach(r => {
                r(t)
            }))
        }
        isOnline() {
            return _(this, as)
        }
    }, as = new WeakMap, In = new WeakMap, us = new WeakMap, vp),
    yl = new jS;

function PS() {
    let e, t;
    const n = new Promise((s, o) => {
        e = s, t = o
    });
    n.status = "pending", n.catch(() => {});

    function r(s) {
        Object.assign(n, s), delete n.resolve, delete n.reject
    }
    return n.resolve = s => {
        r({
            status: "fulfilled",
            value: s
        }), e(s)
    }, n.reject = s => {
        r({
            status: "rejected",
            reason: s
        }), t(s)
    }, n
}

function TS(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function av(e) {
    return (e ? ? "online") === "online" ? yl.isOnline() : !0
}
var uv = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e == null ? void 0 : e.revert, this.silent = e == null ? void 0 : e.silent
    }
};

function La(e) {
    return e instanceof uv
}

function cv(e) {
    let t = !1,
        n = 0,
        r = !1,
        s;
    const o = PS(),
        i = v => {
            var b;
            r || (d(new uv(v)), (b = e.abort) == null || b.call(e))
        },
        l = () => {
            t = !0
        },
        a = () => {
            t = !1
        },
        c = () => lv.isFocused() && (e.networkMode === "always" || yl.isOnline()) && e.canRun(),
        p = () => av(e.networkMode) && e.canRun(),
        f = v => {
            var b;
            r || (r = !0, (b = e.onSuccess) == null || b.call(e, v), s == null || s(), o.resolve(v))
        },
        d = v => {
            var b;
            r || (r = !0, (b = e.onError) == null || b.call(e, v), s == null || s(), o.reject(v))
        },
        y = () => new Promise(v => {
            var b;
            s = m => {
                (r || c()) && v(m)
            }, (b = e.onPause) == null || b.call(e)
        }).then(() => {
            var v;
            s = void 0, r || (v = e.onContinue) == null || v.call(e)
        }),
        w = () => {
            if (r) return;
            let v;
            const b = n === 0 ? e.initialPromise : void 0;
            try {
                v = b ? ? e.fn()
            } catch (m) {
                v = Promise.reject(m)
            }
            Promise.resolve(v).then(f).catch(m => {
                var j;
                if (r) return;
                const h = e.retry ? ? (ql ? 0 : 3),
                    g = e.retryDelay ? ? TS,
                    E = typeof g == "function" ? g(n, m) : g,
                    C = h === !0 || typeof h == "number" && n < h || typeof h == "function" && h(n, m);
                if (t || !C) {
                    d(m);
                    return
                }
                n++, (j = e.onFail) == null || j.call(e, n, m), SS(E).then(() => c() ? void 0 : y()).then(() => {
                    t ? d(m) : w()
                })
            })
        };
    return {
        promise: o,
        cancel: i,
        continue: () => (s == null || s(), o),
        cancelRetry: l,
        continueRetry: a,
        canStart: p,
        start: () => (p() ? w() : y().then(w), o)
    }
}

function RS() {
    let e = [],
        t = 0,
        n = l => {
            l()
        },
        r = l => {
            l()
        },
        s = l => setTimeout(l, 0);
    const o = l => {
            t ? e.push(l) : s(() => {
                n(l)
            })
        },
        i = () => {
            const l = e;
            e = [], l.length && s(() => {
                r(() => {
                    l.forEach(a => {
                        n(a)
                    })
                })
            })
        };
    return {
        batch: l => {
            let a;
            t++;
            try {
                a = l()
            } finally {
                t--, t || i()
            }
            return a
        },
        batchCalls: l => (...a) => {
            o(() => {
                l(...a)
            })
        },
        schedule: o,
        setNotifyFunction: l => {
            n = l
        },
        setBatchNotifyFunction: l => {
            r = l
        },
        setScheduler: l => {
            s = l
        }
    }
}
var Xe = RS(),
    yr, yp, dv = (yp = class {
        constructor() {
            le(this, yr)
        }
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), xS(this.gcTime) && ne(this, yr, setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ? ? (ql ? 1 / 0 : 5 * 60 * 1e3))
        }
        clearGcTimeout() {
            _(this, yr) && (clearTimeout(_(this, yr)), ne(this, yr, void 0))
        }
    }, yr = new WeakMap, yp),
    cs, ds, bt, We, $o, xr, Ot, cn, xp, _S = (xp = class extends dv {
        constructor(t) {
            super();
            le(this, Ot);
            le(this, cs);
            le(this, ds);
            le(this, bt);
            le(this, We);
            le(this, $o);
            le(this, xr);
            ne(this, xr, !1), ne(this, $o, t.defaultOptions), this.setOptions(t.options), this.observers = [], ne(this, bt, t.cache), this.queryKey = t.queryKey, this.queryHash = t.queryHash, ne(this, cs, OS(this.options)), this.state = t.state ? ? _(this, cs), this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            var t;
            return (t = _(this, We)) == null ? void 0 : t.promise
        }
        setOptions(t) {
            this.options = { ..._(this, $o),
                ...t
            }, this.updateGcTime(this.options.gcTime)
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && _(this, bt).remove(this)
        }
        setData(t, n) {
            const r = ES(this.state.data, t, this.options);
            return Ve(this, Ot, cn).call(this, {
                data: r,
                type: "success",
                dataUpdatedAt: n == null ? void 0 : n.updatedAt,
                manual: n == null ? void 0 : n.manual
            }), r
        }
        setState(t, n) {
            Ve(this, Ot, cn).call(this, {
                type: "setState",
                state: t,
                setStateOptions: n
            })
        }
        cancel(t) {
            var r, s;
            const n = (r = _(this, We)) == null ? void 0 : r.promise;
            return (s = _(this, We)) == null || s.cancel(t), n ? n.then(At).catch(At) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        reset() {
            this.destroy(), this.setState(_(this, cs))
        }
        isActive() {
            return this.observers.some(t => bS(t.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === id || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
        }
        isStale() {
            return this.state.isInvalidated ? !0 : this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0
        }
        isStaleByTime(t = 0) {
            return this.state.isInvalidated || this.state.data === void 0 || !wS(this.state.dataUpdatedAt, t)
        }
        onFocus() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = _(this, We)) == null || n.continue()
        }
        onOnline() {
            var n;
            const t = this.observers.find(r => r.shouldFetchOnReconnect());
            t == null || t.refetch({
                cancelRefetch: !1
            }), (n = _(this, We)) == null || n.continue()
        }
        addObserver(t) {
            this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), _(this, bt).notify({
                type: "observerAdded",
                query: this,
                observer: t
            }))
        }
        removeObserver(t) {
            this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t), this.observers.length || (_(this, We) && (_(this, xr) ? _(this, We).cancel({
                revert: !0
            }) : _(this, We).cancelRetry()), this.scheduleGc()), _(this, bt).notify({
                type: "observerRemoved",
                query: this,
                observer: t
            }))
        }
        getObserversCount() {
            return this.observers.length
        }
        invalidate() {
            this.state.isInvalidated || Ve(this, Ot, cn).call(this, {
                type: "invalidate"
            })
        }
        fetch(t, n) {
            var a, c, p;
            if (this.state.fetchStatus !== "idle") {
                if (this.state.data !== void 0 && (n != null && n.cancelRefetch)) this.cancel({
                    silent: !0
                });
                else if (_(this, We)) return _(this, We).continueRetry(), _(this, We).promise
            }
            if (t && this.setOptions(t), !this.options.queryFn) {
                const f = this.observers.find(d => d.options.queryFn);
                f && this.setOptions(f.options)
            }
            const r = new AbortController,
                s = f => {
                    Object.defineProperty(f, "signal", {
                        enumerable: !0,
                        get: () => (ne(this, xr, !0), r.signal)
                    })
                },
                o = () => {
                    const f = iv(this.options, n),
                        d = {
                            queryKey: this.queryKey,
                            meta: this.meta
                        };
                    return s(d), ne(this, xr, !1), this.options.persister ? this.options.persister(f, d, this) : f(d)
                },
                i = {
                    fetchOptions: n,
                    options: this.options,
                    queryKey: this.queryKey,
                    state: this.state,
                    fetchFn: o
                };
            s(i), (a = this.options.behavior) == null || a.onFetch(i, this), ne(this, ds, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = i.fetchOptions) == null ? void 0 : c.meta)) && Ve(this, Ot, cn).call(this, {
                type: "fetch",
                meta: (p = i.fetchOptions) == null ? void 0 : p.meta
            });
            const l = f => {
                var d, y, w, v;
                La(f) && f.silent || Ve(this, Ot, cn).call(this, {
                    type: "error",
                    error: f
                }), La(f) || ((y = (d = _(this, bt).config).onError) == null || y.call(d, f, this), (v = (w = _(this, bt).config).onSettled) == null || v.call(w, this.state.data, f, this)), this.scheduleGc()
            };
            return ne(this, We, cv({
                initialPromise: n == null ? void 0 : n.initialPromise,
                fn: i.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: f => {
                    var d, y, w, v;
                    if (f === void 0) {
                        l(new Error(`${this.queryHash} data is undefined`));
                        return
                    }
                    try {
                        this.setData(f)
                    } catch (b) {
                        l(b);
                        return
                    }(y = (d = _(this, bt).config).onSuccess) == null || y.call(d, f, this), (v = (w = _(this, bt).config).onSettled) == null || v.call(w, f, this.state.error, this), this.scheduleGc()
                },
                onError: l,
                onFail: (f, d) => {
                    Ve(this, Ot, cn).call(this, {
                        type: "failed",
                        failureCount: f,
                        error: d
                    })
                },
                onPause: () => {
                    Ve(this, Ot, cn).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    Ve(this, Ot, cn).call(this, {
                        type: "continue"
                    })
                },
                retry: i.options.retry,
                retryDelay: i.options.retryDelay,
                networkMode: i.options.networkMode,
                canRun: () => !0
            })), _(this, We).start()
        }
    }, cs = new WeakMap, ds = new WeakMap, bt = new WeakMap, We = new WeakMap, $o = new WeakMap, xr = new WeakMap, Ot = new WeakSet, cn = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        fetchFailureCount: t.failureCount,
                        fetchFailureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...r,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...r,
                        ...AS(r.data, this.options),
                        fetchMeta: t.meta ? ? null
                    };
                case "success":
                    return { ...r,
                        data: t.data,
                        dataUpdateCount: r.dataUpdateCount + 1,
                        dataUpdatedAt: t.dataUpdatedAt ? ? Date.now(),
                        error: null,
                        isInvalidated: !1,
                        status: "success",
                        ...!t.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                case "error":
                    const s = t.error;
                    return La(s) && s.revert && _(this, ds) ? { ..._(this, ds),
                        fetchStatus: "idle"
                    } : { ...r,
                        error: s,
                        errorUpdateCount: r.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: r.fetchFailureCount + 1,
                        fetchFailureReason: s,
                        fetchStatus: "idle",
                        status: "error"
                    };
                case "invalidate":
                    return { ...r,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...r,
                        ...t.state
                    }
            }
        };
        this.state = n(this.state), Xe.batch(() => {
            this.observers.forEach(r => {
                r.onQueryUpdate()
            }), _(this, bt).notify({
                query: this,
                type: "updated",
                action: t
            })
        })
    }, xp);

function AS(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: av(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function OS(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        n = t !== void 0,
        r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var qt, wp, FS = (wp = class extends Yl {
        constructor(t = {}) {
            super();
            le(this, qt);
            this.config = t, ne(this, qt, new Map)
        }
        build(t, n, r) {
            const s = n.queryKey,
                o = n.queryHash ? ? od(s, n);
            let i = this.get(o);
            return i || (i = new _S({
                cache: this,
                queryKey: s,
                queryHash: o,
                options: t.defaultQueryOptions(n),
                state: r,
                defaultOptions: t.getQueryDefaults(s)
            }), this.add(i)), i
        }
        add(t) {
            _(this, qt).has(t.queryHash) || (_(this, qt).set(t.queryHash, t), this.notify({
                type: "added",
                query: t
            }))
        }
        remove(t) {
            const n = _(this, qt).get(t.queryHash);
            n && (t.destroy(), n === t && _(this, qt).delete(t.queryHash), this.notify({
                type: "removed",
                query: t
            }))
        }
        clear() {
            Xe.batch(() => {
                this.getAll().forEach(t => {
                    this.remove(t)
                })
            })
        }
        get(t) {
            return _(this, qt).get(t)
        }
        getAll() {
            return [..._(this, qt).values()]
        }
        find(t) {
            const n = {
                exact: !0,
                ...t
            };
            return this.getAll().find(r => Hf(n, r))
        }
        findAll(t = {}) {
            const n = this.getAll();
            return Object.keys(t).length > 0 ? n.filter(r => Hf(t, r)) : n
        }
        notify(t) {
            Xe.batch(() => {
                this.listeners.forEach(n => {
                    n(t)
                })
            })
        }
        onFocus() {
            Xe.batch(() => {
                this.getAll().forEach(t => {
                    t.onFocus()
                })
            })
        }
        onOnline() {
            Xe.batch(() => {
                this.getAll().forEach(t => {
                    t.onOnline()
                })
            })
        }
    }, qt = new WeakMap, wp),
    Xt, Ge, wr, Zt, _n, bp, MS = (bp = class extends dv {
        constructor(t) {
            super();
            le(this, Zt);
            le(this, Xt);
            le(this, Ge);
            le(this, wr);
            this.mutationId = t.mutationId, ne(this, Ge, t.mutationCache), ne(this, Xt, []), this.state = t.state || LS(), this.setOptions(t.options), this.scheduleGc()
        }
        setOptions(t) {
            this.options = t, this.updateGcTime(this.options.gcTime)
        }
        get meta() {
            return this.options.meta
        }
        addObserver(t) {
            _(this, Xt).includes(t) || (_(this, Xt).push(t), this.clearGcTimeout(), _(this, Ge).notify({
                type: "observerAdded",
                mutation: this,
                observer: t
            }))
        }
        removeObserver(t) {
            ne(this, Xt, _(this, Xt).filter(n => n !== t)), this.scheduleGc(), _(this, Ge).notify({
                type: "observerRemoved",
                mutation: this,
                observer: t
            })
        }
        optionalRemove() {
            _(this, Xt).length || (this.state.status === "pending" ? this.scheduleGc() : _(this, Ge).remove(this))
        }
        continue () {
            var t;
            return ((t = _(this, wr)) == null ? void 0 : t.continue()) ? ? this.execute(this.state.variables)
        }
        async execute(t) {
            var s, o, i, l, a, c, p, f, d, y, w, v, b, m, h, g, E, C, j, T;
            ne(this, wr, cv({
                fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
                onFail: (R, B) => {
                    Ve(this, Zt, _n).call(this, {
                        type: "failed",
                        failureCount: R,
                        error: B
                    })
                },
                onPause: () => {
                    Ve(this, Zt, _n).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    Ve(this, Zt, _n).call(this, {
                        type: "continue"
                    })
                },
                retry: this.options.retry ? ? 0,
                retryDelay: this.options.retryDelay,
                networkMode: this.options.networkMode,
                canRun: () => _(this, Ge).canRun(this)
            }));
            const n = this.state.status === "pending",
                r = !_(this, wr).canStart();
            try {
                if (!n) {
                    Ve(this, Zt, _n).call(this, {
                        type: "pending",
                        variables: t,
                        isPaused: r
                    }), await ((o = (s = _(this, Ge).config).onMutate) == null ? void 0 : o.call(s, t, this));
                    const B = await ((l = (i = this.options).onMutate) == null ? void 0 : l.call(i, t));
                    B !== this.state.context && Ve(this, Zt, _n).call(this, {
                        type: "pending",
                        context: B,
                        variables: t,
                        isPaused: r
                    })
                }
                const R = await _(this, wr).start();
                return await ((c = (a = _(this, Ge).config).onSuccess) == null ? void 0 : c.call(a, R, t, this.state.context, this)), await ((f = (p = this.options).onSuccess) == null ? void 0 : f.call(p, R, t, this.state.context)), await ((y = (d = _(this, Ge).config).onSettled) == null ? void 0 : y.call(d, R, null, this.state.variables, this.state.context, this)), await ((v = (w = this.options).onSettled) == null ? void 0 : v.call(w, R, null, t, this.state.context)), Ve(this, Zt, _n).call(this, {
                    type: "success",
                    data: R
                }), R
            } catch (R) {
                try {
                    throw await ((m = (b = _(this, Ge).config).onError) == null ? void 0 : m.call(b, R, t, this.state.context, this)), await ((g = (h = this.options).onError) == null ? void 0 : g.call(h, R, t, this.state.context)), await ((C = (E = _(this, Ge).config).onSettled) == null ? void 0 : C.call(E, void 0, R, this.state.variables, this.state.context, this)), await ((T = (j = this.options).onSettled) == null ? void 0 : T.call(j, void 0, R, t, this.state.context)), R
                } finally {
                    Ve(this, Zt, _n).call(this, {
                        type: "error",
                        error: R
                    })
                }
            } finally {
                _(this, Ge).runNext(this)
            }
        }
    }, Xt = new WeakMap, Ge = new WeakMap, wr = new WeakMap, Zt = new WeakSet, _n = function(t) {
        const n = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        failureCount: t.failureCount,
                        failureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        isPaused: !0
                    };
                case "continue":
                    return { ...r,
                        isPaused: !1
                    };
                case "pending":
                    return { ...r,
                        context: t.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: t.isPaused,
                        status: "pending",
                        variables: t.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...r,
                        data: t.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...r,
                        data: void 0,
                        error: t.error,
                        failureCount: r.failureCount + 1,
                        failureReason: t.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = n(this.state), Xe.batch(() => {
            _(this, Xt).forEach(r => {
                r.onMutationUpdate(t)
            }), _(this, Ge).notify({
                mutation: this,
                type: "updated",
                action: t
            })
        })
    }, bp);

function LS() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var ct, Vo, Sp, DS = (Sp = class extends Yl {
    constructor(t = {}) {
        super();
        le(this, ct);
        le(this, Vo);
        this.config = t, ne(this, ct, new Map), ne(this, Vo, Date.now())
    }
    build(t, n, r) {
        const s = new MS({
            mutationCache: this,
            mutationId: ++ti(this, Vo)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(s), s
    }
    add(t) {
        const n = Ni(t),
            r = _(this, ct).get(n) ? ? [];
        r.push(t), _(this, ct).set(n, r), this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        var r;
        const n = Ni(t);
        if (_(this, ct).has(n)) {
            const s = (r = _(this, ct).get(n)) == null ? void 0 : r.filter(o => o !== t);
            s && (s.length === 0 ? _(this, ct).delete(n) : _(this, ct).set(n, s))
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        var r;
        const n = (r = _(this, ct).get(Ni(t))) == null ? void 0 : r.find(s => s.state.status === "pending");
        return !n || n === t
    }
    runNext(t) {
        var r;
        const n = (r = _(this, ct).get(Ni(t))) == null ? void 0 : r.find(s => s !== t && s.state.isPaused);
        return (n == null ? void 0 : n.continue()) ? ? Promise.resolve()
    }
    clear() {
        Xe.batch(() => {
            this.getAll().forEach(t => {
                this.remove(t)
            })
        })
    }
    getAll() {
        return [..._(this, ct).values()].flat()
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Qf(n, r))
    }
    findAll(t = {}) {
        return this.getAll().filter(n => Qf(t, n))
    }
    notify(t) {
        Xe.batch(() => {
            this.listeners.forEach(n => {
                n(t)
            })
        })
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Xe.batch(() => Promise.all(t.map(n => n.continue().catch(At))))
    }
}, ct = new WeakMap, Vo = new WeakMap, Sp);

function Ni(e) {
    var t;
    return ((t = e.options.scope) == null ? void 0 : t.id) ? ? String(e.mutationId)
}

function Yf(e) {
    return {
        onFetch: (t, n) => {
            var p, f, d, y, w;
            const r = t.options,
                s = (d = (f = (p = t.fetchOptions) == null ? void 0 : p.meta) == null ? void 0 : f.fetchMore) == null ? void 0 : d.direction,
                o = ((y = t.state.data) == null ? void 0 : y.pages) || [],
                i = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
            let l = {
                    pages: [],
                    pageParams: []
                },
                a = 0;
            const c = async () => {
                let v = !1;
                const b = g => {
                        Object.defineProperty(g, "signal", {
                            enumerable: !0,
                            get: () => (t.signal.aborted ? v = !0 : t.signal.addEventListener("abort", () => {
                                v = !0
                            }), t.signal)
                        })
                    },
                    m = iv(t.options, t.fetchOptions),
                    h = async (g, E, C) => {
                        if (v) return Promise.reject();
                        if (E == null && g.pages.length) return Promise.resolve(g);
                        const j = {
                            queryKey: t.queryKey,
                            pageParam: E,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        b(j);
                        const T = await m(j),
                            {
                                maxPages: R
                            } = t.options,
                            B = C ? NS : CS;
                        return {
                            pages: B(g.pages, T, R),
                            pageParams: B(g.pageParams, E, R)
                        }
                    };
                if (s && o.length) {
                    const g = s === "backward",
                        E = g ? IS : qf,
                        C = {
                            pages: o,
                            pageParams: i
                        },
                        j = E(r, C);
                    l = await h(C, j, g)
                } else {
                    const g = e ? ? o.length;
                    do {
                        const E = a === 0 ? i[0] ? ? r.initialPageParam : qf(r, l);
                        if (a > 0 && E == null) break;
                        l = await h(l, E), a++
                    } while (a < g)
                }
                return l
            };
            t.options.persister ? t.fetchFn = () => {
                var v, b;
                return (b = (v = t.options).persister) == null ? void 0 : b.call(v, c, {
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            } : t.fetchFn = c
        }
    }
}

function qf(e, {
    pages: t,
    pageParams: n
}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}

function IS(e, {
    pages: t,
    pageParams: n
}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var Ce, zn, $n, fs, ps, Vn, hs, ms, Ep, zS = (Ep = class {
        constructor(e = {}) {
            le(this, Ce);
            le(this, zn);
            le(this, $n);
            le(this, fs);
            le(this, ps);
            le(this, Vn);
            le(this, hs);
            le(this, ms);
            ne(this, Ce, e.queryCache || new FS), ne(this, zn, e.mutationCache || new DS), ne(this, $n, e.defaultOptions || {}), ne(this, fs, new Map), ne(this, ps, new Map), ne(this, Vn, 0)
        }
        mount() {
            ti(this, Vn)._++, _(this, Vn) === 1 && (ne(this, hs, lv.subscribe(async e => {
                e && (await this.resumePausedMutations(), _(this, Ce).onFocus())
            })), ne(this, ms, yl.subscribe(async e => {
                e && (await this.resumePausedMutations(), _(this, Ce).onOnline())
            })))
        }
        unmount() {
            var e, t;
            ti(this, Vn)._--, _(this, Vn) === 0 && ((e = _(this, hs)) == null || e.call(this), ne(this, hs, void 0), (t = _(this, ms)) == null || t.call(this), ne(this, ms, void 0))
        }
        isFetching(e) {
            return _(this, Ce).findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return _(this, zn).findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = _(this, Ce).get(t.queryHash)) == null ? void 0 : n.state.data
        }
        ensureQueryData(e) {
            const t = this.getQueryData(e.queryKey);
            if (t === void 0) return this.fetchQuery(e); {
                const n = this.defaultQueryOptions(e),
                    r = _(this, Ce).build(this, n);
                return e.revalidateIfStale && r.isStaleByTime(Wf(n.staleTime, r)) && this.prefetchQuery(n), Promise.resolve(t)
            }
        }
        getQueriesData(e) {
            return _(this, Ce).findAll(e).map(({
                queryKey: t,
                state: n
            }) => {
                const r = n.data;
                return [t, r]
            })
        }
        setQueryData(e, t, n) {
            const r = this.defaultQueryOptions({
                    queryKey: e
                }),
                s = _(this, Ce).get(r.queryHash),
                o = s == null ? void 0 : s.state.data,
                i = yS(t, o);
            if (i !== void 0) return _(this, Ce).build(this, r).setData(i, { ...n,
                manual: !0
            })
        }
        setQueriesData(e, t, n) {
            return Xe.batch(() => _(this, Ce).findAll(e).map(({
                queryKey: r
            }) => [r, this.setQueryData(r, t, n)]))
        }
        getQueryState(e) {
            var n;
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return (n = _(this, Ce).get(t.queryHash)) == null ? void 0 : n.state
        }
        removeQueries(e) {
            const t = _(this, Ce);
            Xe.batch(() => {
                t.findAll(e).forEach(n => {
                    t.remove(n)
                })
            })
        }
        resetQueries(e, t) {
            const n = _(this, Ce),
                r = {
                    type: "active",
                    ...e
                };
            return Xe.batch(() => (n.findAll(e).forEach(s => {
                s.reset()
            }), this.refetchQueries(r, t)))
        }
        cancelQueries(e = {}, t = {}) {
            const n = {
                    revert: !0,
                    ...t
                },
                r = Xe.batch(() => _(this, Ce).findAll(e).map(s => s.cancel(n)));
            return Promise.all(r).then(At).catch(At)
        }
        invalidateQueries(e = {}, t = {}) {
            return Xe.batch(() => {
                if (_(this, Ce).findAll(e).forEach(r => {
                        r.invalidate()
                    }), e.refetchType === "none") return Promise.resolve();
                const n = { ...e,
                    type: e.refetchType ? ? e.type ? ? "active"
                };
                return this.refetchQueries(n, t)
            })
        }
        refetchQueries(e = {}, t) {
            const n = { ...t,
                    cancelRefetch: (t == null ? void 0 : t.cancelRefetch) ? ? !0
                },
                r = Xe.batch(() => _(this, Ce).findAll(e).filter(s => !s.isDisabled()).map(s => {
                    let o = s.fetch(void 0, n);
                    return n.throwOnError || (o = o.catch(At)), s.state.fetchStatus === "paused" ? Promise.resolve() : o
                }));
            return Promise.all(r).then(At)
        }
        fetchQuery(e) {
            const t = this.defaultQueryOptions(e);
            t.retry === void 0 && (t.retry = !1);
            const n = _(this, Ce).build(this, t);
            return n.isStaleByTime(Wf(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(At).catch(At)
        }
        fetchInfiniteQuery(e) {
            return e.behavior = Yf(e.pages), this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(At).catch(At)
        }
        ensureInfiniteQueryData(e) {
            return e.behavior = Yf(e.pages), this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return yl.isOnline() ? _(this, zn).resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return _(this, Ce)
        }
        getMutationCache() {
            return _(this, zn)
        }
        getDefaultOptions() {
            return _(this, $n)
        }
        setDefaultOptions(e) {
            ne(this, $n, e)
        }
        setQueryDefaults(e, t) {
            _(this, fs).set(Lo(e), {
                queryKey: e,
                defaultOptions: t
            })
        }
        getQueryDefaults(e) {
            const t = [..._(this, fs).values()];
            let n = {};
            return t.forEach(r => {
                Do(e, r.queryKey) && (n = { ...n,
                    ...r.defaultOptions
                })
            }), n
        }
        setMutationDefaults(e, t) {
            _(this, ps).set(Lo(e), {
                mutationKey: e,
                defaultOptions: t
            })
        }
        getMutationDefaults(e) {
            const t = [..._(this, ps).values()];
            let n = {};
            return t.forEach(r => {
                Do(e, r.mutationKey) && (n = { ...n,
                    ...r.defaultOptions
                })
            }), n
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const t = { ..._(this, $n).queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return t.queryHash || (t.queryHash = od(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.enabled !== !0 && t.queryFn === id && (t.enabled = !1), t
        }
        defaultMutationOptions(e) {
            return e != null && e._defaulted ? e : { ..._(this, $n).mutations,
                ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted: !0
            }
        }
        clear() {
            _(this, Ce).clear(), _(this, zn).clear()
        }
    }, Ce = new WeakMap, zn = new WeakMap, $n = new WeakMap, fs = new WeakMap, ps = new WeakMap, Vn = new WeakMap, hs = new WeakMap, ms = new WeakMap, Ep),
    $S = x.createContext(void 0),
    VS = ({
        client: e,
        children: t
    }) => (x.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), u.jsx($S.Provider, {
        value: e,
        children: t
    }));
/**
 * @remix-run/router v1.20.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Io() {
    return Io = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Io.apply(this, arguments)
}
var Wn;
(function(e) {
    e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE"
})(Wn || (Wn = {}));
const Xf = "popstate";

function US(e) {
    e === void 0 && (e = {});

    function t(r, s) {
        let {
            pathname: o,
            search: i,
            hash: l
        } = r.location;
        return Qu("", {
            pathname: o,
            search: i,
            hash: l
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }

    function n(r, s) {
        return typeof s == "string" ? s : xl(s)
    }
    return WS(t, n, null, e)
}

function _e(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function fv(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function BS() {
    return Math.random().toString(36).substr(2, 8)
}

function Zf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function Qu(e, t, n, r) {
    return n === void 0 && (n = null), Io({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? As(t) : t, {
        state: n,
        key: t && t.key || r || BS()
    })
}

function xl(e) {
    let {
        pathname: t = "/",
        search: n = "",
        hash: r = ""
    } = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r), t
}

function As(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)), e && (t.pathname = e)
    }
    return t
}

function WS(e, t, n, r) {
    r === void 0 && (r = {});
    let {
        window: s = document.defaultView,
        v5Compat: o = !1
    } = r, i = s.history, l = Wn.Pop, a = null, c = p();
    c == null && (c = 0, i.replaceState(Io({}, i.state, {
        idx: c
    }), ""));

    function p() {
        return (i.state || {
            idx: null
        }).idx
    }

    function f() {
        l = Wn.Pop;
        let b = p(),
            m = b == null ? null : b - c;
        c = b, a && a({
            action: l,
            location: v.location,
            delta: m
        })
    }

    function d(b, m) {
        l = Wn.Push;
        let h = Qu(v.location, b, m);
        c = p() + 1;
        let g = Zf(h, c),
            E = v.createHref(h);
        try {
            i.pushState(g, "", E)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError") throw C;
            s.location.assign(E)
        }
        o && a && a({
            action: l,
            location: v.location,
            delta: 1
        })
    }

    function y(b, m) {
        l = Wn.Replace;
        let h = Qu(v.location, b, m);
        c = p();
        let g = Zf(h, c),
            E = v.createHref(h);
        i.replaceState(g, "", E), o && a && a({
            action: l,
            location: v.location,
            delta: 0
        })
    }

    function w(b) {
        let m = s.location.origin !== "null" ? s.location.origin : s.location.href,
            h = typeof b == "string" ? b : xl(b);
        return h = h.replace(/ $/, "%20"), _e(m, "No window.location.(origin|href) available to create URL for href: " + h), new URL(h, m)
    }
    let v = {
        get action() {
            return l
        },
        get location() {
            return e(s, i)
        },
        listen(b) {
            if (a) throw new Error("A history only accepts one active listener");
            return s.addEventListener(Xf, f), a = b, () => {
                s.removeEventListener(Xf, f), a = null
            }
        },
        createHref(b) {
            return t(s, b)
        },
        createURL: w,
        encodeLocation(b) {
            let m = w(b);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: d,
        replace: y,
        go(b) {
            return i.go(b)
        }
    };
    return v
}
var Jf;
(function(e) {
    e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error"
})(Jf || (Jf = {}));

function HS(e, t, n) {
    return n === void 0 && (n = "/"), QS(e, t, n, !1)
}

function QS(e, t, n, r) {
    let s = typeof t == "string" ? As(t) : t,
        o = ld(s.pathname || "/", n);
    if (o == null) return null;
    let i = pv(e);
    KS(i);
    let l = null;
    for (let a = 0; l == null && a < i.length; ++a) {
        let c = sE(o);
        l = nE(i[a], c, r)
    }
    return l
}

function pv(e, t, n, r) {
    t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
    let s = (o, i, l) => {
        let a = {
            relativePath: l === void 0 ? o.path || "" : l,
            caseSensitive: o.caseSensitive === !0,
            childrenIndex: i,
            route: o
        };
        a.relativePath.startsWith("/") && (_e(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."), a.relativePath = a.relativePath.slice(r.length));
        let c = er([r, a.relativePath]),
            p = n.concat(a);
        o.children && o.children.length > 0 && (_e(o.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + c + '".')), pv(o.children, t, p, c)), !(o.path == null && !o.index) && t.push({
            path: c,
            score: eE(c, o.index),
            routesMeta: p
        })
    };
    return e.forEach((o, i) => {
        var l;
        if (o.path === "" || !((l = o.path) != null && l.includes("?"))) s(o, i);
        else
            for (let a of hv(o.path)) s(o, i, a)
    }), t
}

function hv(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t, s = n.endsWith("?"), o = n.replace(/\?$/, "");
    if (r.length === 0) return s ? [o, ""] : [o];
    let i = hv(r.join("/")),
        l = [];
    return l.push(...i.map(a => a === "" ? o : [o, a].join("/"))), s && l.push(...i), l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}

function KS(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : tE(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const GS = /^:[\w-]+$/,
    YS = 3,
    qS = 2,
    XS = 1,
    ZS = 10,
    JS = -2,
    ep = e => e === "*";

function eE(e, t) {
    let n = e.split("/"),
        r = n.length;
    return n.some(ep) && (r += JS), t && (r += qS), n.filter(s => !ep(s)).reduce((s, o) => s + (GS.test(o) ? YS : o === "" ? XS : ZS), r)
}

function tE(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, s) => r === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function nE(e, t, n) {
    let {
        routesMeta: r
    } = e, s = {}, o = "/", i = [];
    for (let l = 0; l < r.length; ++l) {
        let a = r[l],
            c = l === r.length - 1,
            p = o === "/" ? t : t.slice(o.length) || "/",
            f = tp({
                path: a.relativePath,
                caseSensitive: a.caseSensitive,
                end: c
            }, p),
            d = a.route;
        if (!f && c && n && !r[r.length - 1].route.index && (f = tp({
                path: a.relativePath,
                caseSensitive: a.caseSensitive,
                end: !1
            }, p)), !f) return null;
        Object.assign(s, f.params), i.push({
            params: s,
            pathname: er([o, f.pathname]),
            pathnameBase: aE(er([o, f.pathnameBase])),
            route: d
        }), f.pathnameBase !== "/" && (o = er([o, f.pathnameBase]))
    }
    return i
}

function tp(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, r] = rE(e.path, e.caseSensitive, e.end), s = t.match(n);
    if (!s) return null;
    let o = s[0],
        i = o.replace(/(.)\/+$/, "$1"),
        l = s.slice(1);
    return {
        params: r.reduce((c, p, f) => {
            let {
                paramName: d,
                isOptional: y
            } = p;
            if (d === "*") {
                let v = l[f] || "";
                i = o.slice(0, o.length - v.length).replace(/(.)\/+$/, "$1")
            }
            const w = l[f];
            return y && !w ? c[d] = void 0 : c[d] = (w || "").replace(/%2F/g, "/"), c
        }, {}),
        pathname: o,
        pathnameBase: i,
        pattern: e
    }
}

function rE(e, t, n) {
    t === void 0 && (t = !1), n === void 0 && (n = !0), fv(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = [],
        s = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (i, l, a) => (r.push({
            paramName: l,
            isOptional: a != null
        }), a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }), s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? s += "\\/*$" : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"), [new RegExp(s, t ? void 0 : "i"), r]
}

function sE(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return fv(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")), e
    }
}

function ld(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}

function oE(e, t) {
    t === void 0 && (t = "/");
    let {
        pathname: n,
        search: r = "",
        hash: s = ""
    } = typeof e == "string" ? As(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : iE(n, t) : t,
        search: uE(r),
        hash: cE(s)
    }
}

function iE(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(s => {
        s === ".." ? n.length > 1 && n.pop() : s !== "." && n.push(s)
    }), n.length > 1 ? n.join("/") : "/"
}

function Da(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}

function lE(e) {
    return e.filter((t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}

function mv(e, t) {
    let n = lE(e);
    return t ? n.map((r, s) => s === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}

function gv(e, t, n, r) {
    r === void 0 && (r = !1);
    let s;
    typeof e == "string" ? s = As(e) : (s = Io({}, e), _e(!s.pathname || !s.pathname.includes("?"), Da("?", "pathname", "search", s)), _e(!s.pathname || !s.pathname.includes("#"), Da("#", "pathname", "hash", s)), _e(!s.search || !s.search.includes("#"), Da("#", "search", "hash", s)));
    let o = e === "" || s.pathname === "",
        i = o ? "/" : s.pathname,
        l;
    if (i == null) l = n;
    else {
        let f = t.length - 1;
        if (!r && i.startsWith("..")) {
            let d = i.split("/");
            for (; d[0] === "..";) d.shift(), f -= 1;
            s.pathname = d.join("/")
        }
        l = f >= 0 ? t[f] : "/"
    }
    let a = oE(s, l),
        c = i && i !== "/" && i.endsWith("/"),
        p = (o || i === ".") && n.endsWith("/");
    return !a.pathname.endsWith("/") && (c || p) && (a.pathname += "/"), a
}
const er = e => e.join("/").replace(/\/\/+/g, "/"),
    aE = e => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
    uE = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e,
    cE = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;

function dE(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const vv = ["post", "put", "patch", "delete"];
new Set(vv);
const fE = ["get", ...vv];
new Set(fE);
/**
 * React Router v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function zo() {
    return zo = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, zo.apply(this, arguments)
}
const ad = x.createContext(null),
    pE = x.createContext(null),
    Ar = x.createContext(null),
    Xl = x.createContext(null),
    Or = x.createContext({
        outlet: null,
        matches: [],
        isDataRoute: !1
    }),
    yv = x.createContext(null);

function hE(e, t) {
    let {
        relative: n
    } = t === void 0 ? {} : t;
    Yo() || _e(!1);
    let {
        basename: r,
        navigator: s
    } = x.useContext(Ar), {
        hash: o,
        pathname: i,
        search: l
    } = wv(e, {
        relative: n
    }), a = i;
    return r !== "/" && (a = i === "/" ? r : er([r, i])), s.createHref({
        pathname: a,
        search: l,
        hash: o
    })
}

function Yo() {
    return x.useContext(Xl) != null
}

function qo() {
    return Yo() || _e(!1), x.useContext(Xl).location
}

function xv(e) {
    x.useContext(Ar).static || x.useLayoutEffect(e)
}

function mE() {
    let {
        isDataRoute: e
    } = x.useContext(Or);
    return e ? PE() : gE()
}

function gE() {
    Yo() || _e(!1);
    let e = x.useContext(ad),
        {
            basename: t,
            future: n,
            navigator: r
        } = x.useContext(Ar),
        {
            matches: s
        } = x.useContext(Or),
        {
            pathname: o
        } = qo(),
        i = JSON.stringify(mv(s, n.v7_relativeSplatPath)),
        l = x.useRef(!1);
    return xv(() => {
        l.current = !0
    }), x.useCallback(function(c, p) {
        if (p === void 0 && (p = {}), !l.current) return;
        if (typeof c == "number") {
            r.go(c);
            return
        }
        let f = gv(c, JSON.parse(i), o, p.relative === "path");
        e == null && t !== "/" && (f.pathname = f.pathname === "/" ? t : er([t, f.pathname])), (p.replace ? r.replace : r.push)(f, p.state, p)
    }, [t, r, i, o, e])
}

function wv(e, t) {
    let {
        relative: n
    } = t === void 0 ? {} : t, {
        future: r
    } = x.useContext(Ar), {
        matches: s
    } = x.useContext(Or), {
        pathname: o
    } = qo(), i = JSON.stringify(mv(s, r.v7_relativeSplatPath));
    return x.useMemo(() => gv(e, JSON.parse(i), o, n === "path"), [e, i, o, n])
}

function vE(e, t) {
    return yE(e, t)
}

function yE(e, t, n, r) {
    Yo() || _e(!1);
    let {
        navigator: s
    } = x.useContext(Ar), {
        matches: o
    } = x.useContext(Or), i = o[o.length - 1], l = i ? i.params : {};
    i && i.pathname;
    let a = i ? i.pathnameBase : "/";
    i && i.route;
    let c = qo(),
        p;
    if (t) {
        var f;
        let b = typeof t == "string" ? As(t) : t;
        a === "/" || (f = b.pathname) != null && f.startsWith(a) || _e(!1), p = b
    } else p = c;
    let d = p.pathname || "/",
        y = d;
    if (a !== "/") {
        let b = a.replace(/^\//, "").split("/");
        y = "/" + d.replace(/^\//, "").split("/").slice(b.length).join("/")
    }
    let w = HS(e, {
            pathname: y
        }),
        v = EE(w && w.map(b => Object.assign({}, b, {
            params: Object.assign({}, l, b.params),
            pathname: er([a, s.encodeLocation ? s.encodeLocation(b.pathname).pathname : b.pathname]),
            pathnameBase: b.pathnameBase === "/" ? a : er([a, s.encodeLocation ? s.encodeLocation(b.pathnameBase).pathname : b.pathnameBase])
        })), o, n, r);
    return t && v ? x.createElement(Xl.Provider, {
        value: {
            location: zo({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, p),
            navigationType: Wn.Pop
        }
    }, v) : v
}

function xE() {
    let e = jE(),
        t = dE(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        s = {
            padding: "0.5rem",
            backgroundColor: "rgba(200,200,200, 0.5)"
        };
    return x.createElement(x.Fragment, null, x.createElement("h2", null, "Unexpected Application Error!"), x.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? x.createElement("pre", {
        style: s
    }, n) : null, null)
}
const wE = x.createElement(xE, null);
class bE extends x.Component {
    constructor(t) {
        super(t), this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? x.createElement(Or.Provider, {
            value: this.props.routeContext
        }, x.createElement(yv.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}

function SE(e) {
    let {
        routeContext: t,
        match: n,
        children: r
    } = e, s = x.useContext(ad);
    return s && s.static && s.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (s.staticContext._deepestRenderedBoundaryId = n.route.id), x.createElement(Or.Provider, {
        value: t
    }, r)
}

function EE(e, t, n, r) {
    var s;
    if (t === void 0 && (t = []), n === void 0 && (n = null), r === void 0 && (r = null), e == null) {
        var o;
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if ((o = r) != null && o.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let i = e,
        l = (s = n) == null ? void 0 : s.errors;
    if (l != null) {
        let p = i.findIndex(f => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0);
        p >= 0 || _e(!1), i = i.slice(0, Math.min(i.length, p + 1))
    }
    let a = !1,
        c = -1;
    if (n && r && r.v7_partialHydration)
        for (let p = 0; p < i.length; p++) {
            let f = i[p];
            if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (c = p), f.route.id) {
                let {
                    loaderData: d,
                    errors: y
                } = n, w = f.route.loader && d[f.route.id] === void 0 && (!y || y[f.route.id] === void 0);
                if (f.route.lazy || w) {
                    a = !0, c >= 0 ? i = i.slice(0, c + 1) : i = [i[0]];
                    break
                }
            }
        }
    return i.reduceRight((p, f, d) => {
        let y, w = !1,
            v = null,
            b = null;
        n && (y = l && f.route.id ? l[f.route.id] : void 0, v = f.route.errorElement || wE, a && (c < 0 && d === 0 ? (w = !0, b = null) : c === d && (w = !0, b = f.route.hydrateFallbackElement || null)));
        let m = t.concat(i.slice(0, d + 1)),
            h = () => {
                let g;
                return y ? g = v : w ? g = b : f.route.Component ? g = x.createElement(f.route.Component, null) : f.route.element ? g = f.route.element : g = p, x.createElement(SE, {
                    match: f,
                    routeContext: {
                        outlet: p,
                        matches: m,
                        isDataRoute: n != null
                    },
                    children: g
                })
            };
        return n && (f.route.ErrorBoundary || f.route.errorElement || d === 0) ? x.createElement(bE, {
            location: n.location,
            revalidation: n.revalidation,
            component: v,
            error: y,
            children: h(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : h()
    }, null)
}
var bv = function(e) {
        return e.UseBlocker = "useBlocker", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e
    }(bv || {}),
    wl = function(e) {
        return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e
    }(wl || {});

function CE(e) {
    let t = x.useContext(ad);
    return t || _e(!1), t
}

function NE(e) {
    let t = x.useContext(pE);
    return t || _e(!1), t
}

function kE(e) {
    let t = x.useContext(Or);
    return t || _e(!1), t
}

function Sv(e) {
    let t = kE(),
        n = t.matches[t.matches.length - 1];
    return n.route.id || _e(!1), n.route.id
}

function jE() {
    var e;
    let t = x.useContext(yv),
        n = NE(wl.UseRouteError),
        r = Sv(wl.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}

function PE() {
    let {
        router: e
    } = CE(bv.UseNavigateStable), t = Sv(wl.UseNavigateStable), n = x.useRef(!1);
    return xv(() => {
        n.current = !0
    }), x.useCallback(function(s, o) {
        o === void 0 && (o = {}), n.current && (typeof s == "number" ? e.navigate(s) : e.navigate(s, zo({
            fromRouteId: t
        }, o)))
    }, [e, t])
}

function Ir(e) {
    _e(!1)
}

function TE(e) {
    let {
        basename: t = "/",
        children: n = null,
        location: r,
        navigationType: s = Wn.Pop,
        navigator: o,
        static: i = !1,
        future: l
    } = e;
    Yo() && _e(!1);
    let a = t.replace(/^\/*/, "/"),
        c = x.useMemo(() => ({
            basename: a,
            navigator: o,
            static: i,
            future: zo({
                v7_relativeSplatPath: !1
            }, l)
        }), [a, l, o, i]);
    typeof r == "string" && (r = As(r));
    let {
        pathname: p = "/",
        search: f = "",
        hash: d = "",
        state: y = null,
        key: w = "default"
    } = r, v = x.useMemo(() => {
        let b = ld(p, a);
        return b == null ? null : {
            location: {
                pathname: b,
                search: f,
                hash: d,
                state: y,
                key: w
            },
            navigationType: s
        }
    }, [a, p, f, d, y, w, s]);
    return v == null ? null : x.createElement(Ar.Provider, {
        value: c
    }, x.createElement(Xl.Provider, {
        children: n,
        value: v
    }))
}

function RE(e) {
    let {
        children: t,
        location: n
    } = e;
    return vE(Ku(t), n)
}
new Promise(() => {});

function Ku(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return x.Children.forEach(e, (r, s) => {
        if (!x.isValidElement(r)) return;
        let o = [...t, s];
        if (r.type === x.Fragment) {
            n.push.apply(n, Ku(r.props.children, o));
            return
        }
        r.type !== Ir && _e(!1), !r.props.index || !r.props.children || _e(!1);
        let i = {
            id: r.props.id || o.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (i.children = Ku(r.props.children, o)), n.push(i)
    }), n
}
/**
 * React Router DOM v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Gu() {
    return Gu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }, Gu.apply(this, arguments)
}

function _E(e, t) {
    if (e == null) return {};
    var n = {},
        r = Object.keys(e),
        s, o;
    for (o = 0; o < r.length; o++) s = r[o], !(t.indexOf(s) >= 0) && (n[s] = e[s]);
    return n
}

function AE(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}

function OE(e, t) {
    return e.button === 0 && (!t || t === "_self") && !AE(e)
}
const FE = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"],
    ME = "6";
try {
    window.__reactRouterVersion = ME
} catch {}
const LE = "startTransition",
    np = cy[LE];

function DE(e) {
    let {
        basename: t,
        children: n,
        future: r,
        window: s
    } = e, o = x.useRef();
    o.current == null && (o.current = US({
        window: s,
        v5Compat: !0
    }));
    let i = o.current,
        [l, a] = x.useState({
            action: i.action,
            location: i.location
        }),
        {
            v7_startTransition: c
        } = r || {},
        p = x.useCallback(f => {
            c && np ? np(() => a(f)) : a(f)
        }, [a, c]);
    return x.useLayoutEffect(() => i.listen(p), [i, p]), x.createElement(TE, {
        basename: t,
        children: n,
        location: l.location,
        navigationType: l.action,
        navigator: i,
        future: r
    })
}
const IE = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u",
    zE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    rp = x.forwardRef(function(t, n) {
        let {
            onClick: r,
            relative: s,
            reloadDocument: o,
            replace: i,
            state: l,
            target: a,
            to: c,
            preventScrollReset: p,
            viewTransition: f
        } = t, d = _E(t, FE), {
            basename: y
        } = x.useContext(Ar), w, v = !1;
        if (typeof c == "string" && zE.test(c) && (w = c, IE)) try {
            let g = new URL(window.location.href),
                E = c.startsWith("//") ? new URL(g.protocol + c) : new URL(c),
                C = ld(E.pathname, y);
            E.origin === g.origin && C != null ? c = C + E.search + E.hash : v = !0
        } catch {}
        let b = hE(c, {
                relative: s
            }),
            m = $E(c, {
                replace: i,
                state: l,
                target: a,
                preventScrollReset: p,
                relative: s,
                viewTransition: f
            });

        function h(g) {
            r && r(g), g.defaultPrevented || m(g)
        }
        return x.createElement("a", Gu({}, d, {
            href: w || b,
            onClick: v || o ? r : h,
            ref: n,
            target: a
        }))
    });
var sp;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState"
})(sp || (sp = {}));
var op;
(function(e) {
    e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration"
})(op || (op = {}));

function $E(e, t) {
    let {
        target: n,
        replace: r,
        state: s,
        preventScrollReset: o,
        relative: i,
        viewTransition: l
    } = t === void 0 ? {} : t, a = mE(), c = qo(), p = wv(e, {
        relative: i
    });
    return x.useCallback(f => {
        if (OE(f, n)) {
            f.preventDefault();
            let d = r !== void 0 ? r : xl(c) === xl(p);
            a(e, {
                replace: d,
                state: s,
                preventScrollReset: o,
                relative: i,
                viewTransition: l
            })
        }
    }, [c, a, p, r, s, n, e, o, i, l])
}
const VE = Yc("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline"
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }),
    Hn = x.forwardRef(({
        className: e,
        variant: t,
        size: n,
        asChild: r = !1,
        ...s
    }, o) => {
        const i = r ? Es : "button";
        return u.jsx(i, {
            className: Te(VE({
                variant: t,
                size: n,
                className: e
            })),
            ref: o,
            ...s
        })
    });
Hn.displayName = "Button";
const Ev = () => {
        const [e, t] = x.useState(!1);
        return u.jsx("header", {
            className: "bg-white shadow-sm sticky top-0 z-50",
            children: u.jsxs("div", {
                className: "container mx-auto px-4 py-4",
                children: [u.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [u.jsxs("a", {
                        href: "/",
                        className: "flex items-center space-x-2",
                        children: [u.jsx("img", {
                            src: "/logo.svg",
                            alt: "Gvest Logo",
                            className: "w-10 h-10"
                        }), u.jsxs("div", {
                            children: [u.jsx("h1", {
                                className: "text-xl font-bold text-gray-900",
                                children: "Gvest"
                            }), u.jsx("p", {
                                className: "text-xs text-gray-600",
                                children: "Cooperative"
                            })]
                        })]
                    }), u.jsxs("nav", {
                        className: "hidden md:flex items-center space-x-8",
                        children: [u.jsx("a", {
                            href: "#home",
                            className: "text-gray-700 hover:text-red-700 transition-colors",
                            children: "Home"
                        }), u.jsx("a", {
                            href: "#investments",
                            className: "text-gray-700 hover:text-red-700 transition-colors",
                            children: "Investments"
                        }), u.jsx("a", {
                            href: "#about",
                            className: "text-gray-700 hover:text-red-700 transition-colors",
                            children: "About"
                        }), u.jsx(rp, {
                            to: "/contact",
                            className: "text-gray-700 hover:text-red-700 transition-colors",
                            children: "Contact"
                        })]
                    }), u.jsxs("div", {
                        className: "hidden md:flex items-center space-x-4",
                        children: [u.jsx(Hn, {
                            variant: "ghost",
                            className: "text-gray-700",
                            onClick: () => window.open("https://www.gvestglobal.com/auth/login", "_blank"),
                            children: "Login"
                        }), u.jsx(Hn, {
                            className: "text-white",
                            style: {
                                backgroundColor: "#A1000F"
                            },
                            onClick: () => window.open("https://www.gvestglobal.com/auth/register", "_blank"),
                            children: "Register"
                        })]
                    }), u.jsx("button", {
                        className: "md:hidden p-2",
                        onClick: () => t(!e),
                        children: e ? u.jsx(bg, {
                            size: 24
                        }) : u.jsx(k1, {
                            size: 24
                        })
                    })]
                }), e && u.jsx("div", {
                    className: "md:hidden mt-4 pb-4 border-t",
                    children: u.jsxs("nav", {
                        className: "flex flex-col space-y-4 mt-4",
                        children: [u.jsx("a", {
                            href: "#home",
                            className: "text-gray-700",
                            children: "Home"
                        }), u.jsx("a", {
                            href: "#investments",
                            className: "text-gray-700",
                            children: "Investments"
                        }), u.jsx("a", {
                            href: "#about",
                            className: "text-gray-700 block mb-2",
                            children: "About"
                        }), u.jsx(rp, {
                            to: "/contact",
                            className: "text-gray-700",
                            children: "Contact"
                        }), u.jsxs("div", {
                            className: "flex flex-col space-y-2 pt-4",
                            children: [u.jsx(Hn, {
                                variant: "ghost",
                                onClick: () => window.open("https://www.gvestglobal.com/auth/login", "_blank"),
                                children: "Login"
                            }), u.jsx(Hn, {
                                className: "text-white",
                                style: {
                                    backgroundColor: "#A1000F"
                                },
                                onClick: () => window.open("https://www.gvestglobal.com/auth/register", "_blank"),
                                children: "Register"
                            })]
                        })]
                    })
                })]
            })
        })
    },
    UE = () => u.jsxs(u.Fragment, {
        children: [u.jsx("section", {
            id: "home",
            className: "bg-gradient-to-br from-red-50 to-pink-50 py-20",
            children: u.jsx("div", {
                className: "container mx-auto px-4",
                children: u.jsxs("div", {
                    className: "grid lg:grid-cols-2 gap-12 items-center",
                    children: [u.jsxs("div", {
                        className: "space-y-8",
                        children: [u.jsxs("div", {
                            className: "space-y-4",
                            children: [u.jsxs("h1", {
                                className: "text-5xl lg:text-6xl font-bold text-gray-900 leading-tight",
                                children: ["Welcome to", u.jsx("span", {
                                    className: "block",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: "Gvest Cooperative"
                                }), u.jsx("span", {
                                    className: "block text-2xl lg:text-3xl font-medium text-gray-700 mt-2",
                                    children: "Multipurpose Society"
                                })]
                            }), u.jsxs("div", {
                                className: "space-y-2",
                                children: [u.jsx("h2", {
                                    className: "text-2xl lg:text-3xl font-semibold",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: "Africa's First Digital Investment Cooperative"
                                }), u.jsx("p", {
                                    className: "text-xl text-gray-600 leading-relaxed max-w-2xl",
                                    children: "We're on a mission to make wealth creation simple, smart, and accessible — for everyone."
                                }), u.jsx("p", {
                                    className: "text-lg text-gray-600 leading-relaxed max-w-2xl",
                                    children: "Gvest isn't just a platform. It's a new way to invest — built on trust, strategy, and community."
                                })]
                            })]
                        }), u.jsxs("div", {
                            className: "space-y-4",
                            children: [u.jsx("h3", {
                                className: "text-xl font-semibold text-gray-900",
                                children: "Why Gvest?"
                            }), u.jsx("p", {
                                className: "text-lg text-gray-600",
                                children: "Because you deserve more than savings accounts and empty promises."
                            }), u.jsxs("div", {
                                className: "space-y-3",
                                children: [u.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [u.jsx(bi, {
                                        className: "w-5 h-5",
                                        style: {
                                            color: "#A1000F"
                                        }
                                    }), u.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Return on Investment every year"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [u.jsx(bi, {
                                        className: "w-5 h-5",
                                        style: {
                                            color: "#A1000F"
                                        }
                                    }), u.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Transparent, low-risk investment options"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [u.jsx(bi, {
                                        className: "w-5 h-5",
                                        style: {
                                            color: "#A1000F"
                                        }
                                    }), u.jsx("span", {
                                        className: "text-gray-700",
                                        children: "100% digital, secure, and easy to use"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex items-center space-x-3",
                                    children: [u.jsx(bi, {
                                        className: "w-5 h-5",
                                        style: {
                                            color: "#A1000F"
                                        }
                                    }), u.jsx("span", {
                                        className: "text-gray-700",
                                        children: "Backed by financial experts and trusted cooperative structure"
                                    })]
                                })]
                            })]
                        }), u.jsxs("div", {
                            className: "flex flex-col sm:flex-row gap-4",
                            children: [u.jsxs("a", {
                                href: "#footer",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center justify-center text-white px-8 py-4 text-lg rounded-md",
                                style: {
                                    backgroundColor: "#A1000F"
                                },
                                children: ["Book a Consultation", u.jsx(mg, {
                                    className: "ml-2",
                                    size: 20
                                })]
                            }), u.jsxs("a", {
                                href: "https://youtu.be/Te1la0Z7Xxk",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center justify-center px-8 py-4 text-lg border-2 rounded-md hover:bg-red-50",
                                style: {
                                    borderColor: "#A1000F",
                                    color: "#A1000F"
                                },
                                children: [u.jsx(j1, {
                                    className: "mr-2",
                                    size: 20
                                }), "Watch Demo"]
                            })]
                        }), u.jsxs("div", {
                            className: "flex items-center space-x-8 pt-8",
                            children: [u.jsxs("div", {
                                className: "text-center",
                                children: [u.jsx("p", {
                                    className: "text-3xl font-bold",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: "26%"
                                }), u.jsx("p", {
                                    className: "text-gray-600",
                                    children: "Max ROI"
                                })]
                            }), u.jsxs("div", {
                                className: "text-center",
                                children: [u.jsx("p", {
                                    className: "text-3xl font-bold",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: "3"
                                }), u.jsx("p", {
                                    className: "text-gray-600",
                                    children: "Years Term"
                                })]
                            }), u.jsxs("div", {
                                className: "text-center",
                                children: [u.jsx("p", {
                                    className: "text-3xl font-bold",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: "24/7"
                                }), u.jsx("p", {
                                    className: "text-gray-600",
                                    children: "Support"
                                })]
                            })]
                        })]
                    }), u.jsxs("div", {
                        className: "relative",
                        children: [u.jsx("div", {
                            className: "bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300",
                            children: u.jsxs("div", {
                                className: "space-y-6",
                                children: [u.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [u.jsxs("div", {
                                        className: "flex items-center space-x-2",
                                        children: [u.jsx(A1, {
                                            style: {
                                                color: "#A1000F"
                                            },
                                            size: 24
                                        }), u.jsx("span", {
                                            className: "font-semibold",
                                            children: "My Wallet"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "text-right",
                                        children: [u.jsx("p", {
                                            className: "text-2xl font-bold",
                                            style: {
                                                color: "#A1000F"
                                            },
                                            children: "₦2,450,000"
                                        }), u.jsx("p", {
                                            className: "text-sm text-gray-500",
                                            children: "Total Balance"
                                        })]
                                    })]
                                }), u.jsxs("div", {
                                    className: "grid grid-cols-3 gap-4",
                                    children: [u.jsxs("div", {
                                        className: "bg-red-50 p-4 rounded-lg text-center",
                                        children: [u.jsx("p", {
                                            className: "text-lg font-bold",
                                            style: {
                                                color: "#A1000F"
                                            },
                                            children: "₦"
                                        }), u.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Naira"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "bg-red-50 p-4 rounded-lg text-center",
                                        children: [u.jsx("p", {
                                            className: "text-lg font-bold",
                                            style: {
                                                color: "#A1000F"
                                            },
                                            children: "$"
                                        }), u.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Dollar"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "bg-red-50 p-4 rounded-lg text-center",
                                        children: [u.jsx("p", {
                                            className: "text-lg font-bold",
                                            style: {
                                                color: "#A1000F"
                                            },
                                            children: "£"
                                        }), u.jsx("p", {
                                            className: "text-xs text-gray-600",
                                            children: "Pounds"
                                        })]
                                    })]
                                }), u.jsxs("div", {
                                    className: "p-4 rounded-lg text-white",
                                    style: {
                                        background: "linear-gradient(to right, #A1000F, #C41E3A)"
                                    },
                                    children: [u.jsx("p", {
                                        className: "font-semibold",
                                        children: "Daily Growth"
                                    }), u.jsx("p", {
                                        className: "text-2xl font-bold",
                                        children: "+12.5%"
                                    })]
                                })]
                            })
                        }), u.jsx("div", {
                            className: "absolute -top-4 -right-4 rounded-full p-3 animate-bounce",
                            style: {
                                backgroundColor: "#A1000F"
                            },
                            children: u.jsx(xg, {
                                className: "text-white",
                                size: 24
                            })
                        })]
                    })]
                })
            })
        }), u.jsx("section", {
            id: "about",
            className: "bg-white py-16",
            children: u.jsxs("div", {
                className: "container mx-auto px-4 max-w-4xl",
                children: [u.jsx("h2", {
                    className: "text-3xl font-bold mb-4",
                    style: {
                        color: "#A1000F"
                    },
                    children: "About Gvest"
                }), u.jsx("p", {
                    className: "text-lg text-gray-700 mb-4",
                    children: "Gvest is the first and largest digital cooperative society in the world. We are a wealth-building community, giving our members opportunities to earn passively using equity. We are a company registered with LASCOFED (Lagos State Cooperative Federation Limited) in Nigeria, and also filed with SEC (Securities Exchange Commission) in the United States. Gvest has an impressive number of members and investors, and we are also growing very fast."
                }), u.jsx("p", {
                    className: "text-lg text-gray-700 mb-4",
                    children: "Our investment plans currently are in naira and dollars."
                }), u.jsx("p", {
                    className: "text-lg text-gray-700",
                    children: "Gvest is part of a larger company -- GText Holdings -- A multinational real estate company with presence in Nigeria, US, UK, Dubai and Qatar. Gvest is backed by GText Holdings who is its parent company."
                })]
            })
        })]
    }),
    os = x.forwardRef(({
        className: e,
        ...t
    }, n) => u.jsx("div", {
        ref: n,
        className: Te("rounded-lg border bg-card text-card-foreground shadow-sm", e),
        ...t
    }));
os.displayName = "Card";
const po = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("div", {
    ref: n,
    className: Te("flex flex-col space-y-1.5 p-6", e),
    ...t
}));
po.displayName = "CardHeader";
const ho = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("h3", {
    ref: n,
    className: Te("text-2xl font-semibold leading-none tracking-tight", e),
    ...t
}));
ho.displayName = "CardTitle";
const BE = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("p", {
    ref: n,
    className: Te("text-sm text-muted-foreground", e),
    ...t
}));
BE.displayName = "CardDescription";
const is = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("div", {
    ref: n,
    className: Te("p-6 pt-0", e),
    ...t
}));
is.displayName = "CardContent";
const WE = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("div", {
    ref: n,
    className: Te("flex items-center p-6 pt-0", e),
    ...t
}));
WE.displayName = "CardFooter";
const HE = () => {
        const e = [{
            title: "NAIRA INVESTMENTS",
            subtitle: "FRACTIONAL OWNERSHIP NAIRA SCHEME",
            description: "Invest in naira currency with rates calculated in naira. Perfect for local market exposure.",
            icon: u.jsx(b1, {
                className: "w-8 h-8",
                style: {
                    color: "#A1000F"
                }
            }),
            gradient: "linear-gradient(to br, #A1000F, #C41E3A)",
            buttonColor: "#A1000F"
        }, {
            title: "DOLLAR INVESTMENTS",
            subtitle: "FRACTIONAL OWNERSHIP DOLLAR SCHEME",
            description: "Invest in dollar currency with rates calculated in dollars. Ideal for international diversification.",
            icon: u.jsx(E1, {
                className: "w-8 h-8",
                style: {
                    color: "#A1000F"
                }
            }),
            gradient: "linear-gradient(to br, #A1000F, #C41E3A)",
            buttonColor: "#A1000F"
        }, {
            title: "POUNDS INVESTMENTS",
            subtitle: "FRACTIONAL OWNERSHIP POUNDS SCHEME",
            description: "Invest in pounds currency with rates calculated in pounds. Access to UK market opportunities.",
            icon: u.jsx(P1, {
                className: "w-8 h-8",
                style: {
                    color: "#A1000F"
                }
            }),
            gradient: "linear-gradient(to br, #A1000F, #C41E3A)",
            buttonColor: "#A1000F"
        }];
        return u.jsx("section", {
            id: "investments",
            className: "py-20 bg-gray-50",
            children: u.jsxs("div", {
                className: "container mx-auto px-4",
                children: [u.jsxs("div", {
                    className: "text-center mb-16",
                    children: [u.jsx("h2", {
                        className: "text-4xl font-bold text-gray-900 mb-4",
                        children: "Grow Your Riches Daily"
                    }), u.jsx("h3", {
                        className: "text-2xl font-semibold mb-6",
                        style: {
                            color: "#A1000F"
                        },
                        children: "Invest Today. Secure Tomorrow."
                    }), u.jsx("p", {
                        className: "text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-6",
                        children: "Every day you delay is a missed opportunity to grow. With Gvest, you can start investing with as little as you have, and watch your capital grow — bit by bit, step by step, into long-term wealth."
                    }), u.jsx("p", {
                        className: "text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed",
                        children: "You don't need to be rich to get started. You just need a goal — and a trusted guide to get you there."
                    }), u.jsx("div", {
                        className: "mt-8 p-6 bg-gradient-to-r from-red-100 to-pink-100 rounded-lg inline-block",
                        children: u.jsxs("p", {
                            className: "text-lg font-semibold text-gray-800",
                            children: ["A Clear Path to ", u.jsx("span", {
                                style: {
                                    color: "#A1000F"
                                },
                                className: "text-2xl font-bold",
                                children: "Financial Freedom"
                            })]
                        })
                    })]
                }), u.jsxs("div", {
                    className: "grid md:grid-cols-3 gap-8 mb-16",
                    children: [u.jsxs("div", {
                        className: "text-center",
                        children: [u.jsx("div", {
                            className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4",
                            children: u.jsx(S1, {
                                className: "w-8 h-8",
                                style: {
                                    color: "#A1000F"
                                }
                            })
                        }), u.jsx("h4", {
                            className: "text-lg font-semibold text-gray-900 mb-2",
                            children: "Investment Plans Aligned"
                        }), u.jsx("p", {
                            className: "text-gray-600",
                            children: "Plans that match your goals and risk tolerance"
                        })]
                    }), u.jsxs("div", {
                        className: "text-center",
                        children: [u.jsx("div", {
                            className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4",
                            children: u.jsx(T1, {
                                className: "w-8 h-8",
                                style: {
                                    color: "#A1000F"
                                }
                            })
                        }), u.jsx("h4", {
                            className: "text-lg font-semibold text-gray-900 mb-2",
                            children: "Secure Returns"
                        }), u.jsx("p", {
                            className: "text-gray-600",
                            children: "Minimal risk with transparent processes"
                        })]
                    }), u.jsxs("div", {
                        className: "text-center",
                        children: [u.jsx("div", {
                            className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4",
                            children: u.jsx(wg, {
                                className: "w-8 h-8",
                                style: {
                                    color: "#A1000F"
                                }
                            })
                        }), u.jsx("h4", {
                            className: "text-lg font-semibold text-gray-900 mb-2",
                            children: "Cooperative Community"
                        }), u.jsx("p", {
                            className: "text-gray-600",
                            children: "Built on accountability and shared success"
                        })]
                    })]
                }), u.jsx("div", {
                    className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
                    children: e.map((t, n) => u.jsxs(os, {
                        className: "relative overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2",
                        children: [u.jsx("div", {
                            className: "absolute top-0 left-0 right-0 h-2",
                            style: {
                                background: t.gradient
                            }
                        }), u.jsxs(po, {
                            className: "text-center pt-8",
                            children: [u.jsx("div", {
                                className: "flex justify-center mb-4",
                                children: t.icon
                            }), u.jsx(ho, {
                                className: "text-xl font-bold text-gray-900 mb-2",
                                children: t.title
                            }), u.jsx("p", {
                                className: "text-sm font-medium text-gray-600 uppercase tracking-wide",
                                children: t.subtitle
                            })]
                        }), u.jsxs(is, {
                            className: "px-6 pb-8",
                            children: [u.jsx("p", {
                                className: "text-gray-600 mb-8 leading-relaxed",
                                children: t.description
                            }), t.title === "NAIRA INVESTMENTS" && u.jsxs("div", {
                                className: "space-y-4",
                                children: [u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "₦5,000,000"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Expected ROI:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        style: {
                                            color: "#A1000F"
                                        },
                                        children: "Up to 26%"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment Period:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "3 Years"
                                    })]
                                })]
                            }), t.title === "DOLLAR INVESTMENTS" && u.jsxs("div", {
                                className: "space-y-4",
                                children: [u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "$20,000"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Expected ROI:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        style: {
                                            color: "#A1000F"
                                        },
                                        children: "Up to 14%"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment Period:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "3 Years"
                                    })]
                                })]
                            }), t.title === "POUNDS INVESTMENTS" && u.jsxs("div", {
                                className: "space-y-4",
                                children: [u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "£20,000"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Expected ROI:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        style: {
                                            color: "#A1000F"
                                        },
                                        children: "Up to 14%"
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex justify-between text-sm",
                                    children: [u.jsx("span", {
                                        className: "text-gray-500",
                                        children: "Minimum Investment Period:"
                                    }), u.jsx("span", {
                                        className: "font-semibold",
                                        children: "3 Years"
                                    })]
                                })]
                            }), u.jsxs("a", {
                                href: "#footer",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-full mt-8 inline-flex items-center justify-center px-4 py-2 rounded-md text-white font-medium transition-colors duration-200",
                                style: {
                                    backgroundColor: t.buttonColor
                                },
                                children: ["Book a Consultation", u.jsx(mg, {
                                    className: "ml-2",
                                    size: 16
                                })]
                            })]
                        })]
                    }, n))
                })]
            })
        })
    },
    QE = () => {
        const e = [{
                number: "10",
                description: "Years of Excellence"
            }, {
                number: "3",
                description: "Investment Plans"
            }, {
                number: "5000",
                description: "Thousand Investors"
            }],
            t = [{
                number: "1",
                description: "Digital Cooperative in Africa"
            }, {
                number: "3",
                description: "Currency Options"
            }, {
                number: "3",
                description: "Years Average ROI"
            }, {
                number: "7",
                description: "Days Processing Time"
            }, {
                number: "9",
                description: "Out of 10 Satisfaction"
            }],
            n = ["/lovable-uploads/t2.jpeg", "/lovable-uploads/t1.jpeg", "/lovable-uploads/t3.jpeg", "/lovable-uploads/5e7c821e-ffc3-4f28-b8b5-60ca1f930566.png", "/lovable-uploads/1942646d-3271-4d67-b5f1-05d6f445ce8e.png", "/lovable-uploads/4d149d3e-ae5a-4758-9a69-12a88593e11b.png", "/lovable-uploads/aa17855f-3f4c-4c38-9d95-21a071c51eae.png", "/lovable-uploads/f489eaad-9a25-4819-8928-b6b142a6b893.png", "/lovable-uploads/3c646a18-6609-49e0-abb7-5afc9f668405.png", "/lovable-uploads/1454d430-12f5-4aec-bb75-c2b605758080.png", "/lovable-uploads/25df9bfa-a1df-4f1b-817e-a75da86cdb4d.png", "/lovable-uploads/29dd2e77-5351-4514-9efd-0f18f74a19e5.png", "/lovable-uploads/ce4b755c-37ec-401f-9a37-721b79eacbd2.png", "/lovable-uploads/86108dd2-755b-4230-b4e6-9b6bc70b1325.png"];
        return u.jsx("section", {
            className: "py-20 bg-white",
            children: u.jsxs("div", {
                className: "container mx-auto px-4",
                children: [u.jsxs("div", {
                    className: "text-center mb-16",
                    children: [u.jsx("h2", {
                        className: "text-4xl font-bold text-gray-900 mb-4",
                        children: "PREVIOUS ROI PAYMENTS"
                    }), u.jsx("p", {
                        className: "text-xl text-gray-600 mb-12",
                        children: "Track record of consistent returns for our investors"
                    }), u.jsx("div", {
                        className: "grid md:grid-cols-3 gap-8 mb-16",
                        children: e.map((r, s) => u.jsx(os, {
                            className: "bg-gradient-to-br from-green-50 to-yellow-50 border-0 shadow-lg hover:shadow-xl transition-shadow",
                            children: u.jsxs(is, {
                                className: "p-8 text-center",
                                children: [u.jsx("div", {
                                    className: "w-16 h-16 bg-gradient-to-br from-green-600 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4",
                                    children: u.jsx("span", {
                                        className: "text-3xl font-bold text-white",
                                        children: r.number
                                    })
                                }), u.jsx("p", {
                                    className: "text-lg font-semibold text-gray-800",
                                    children: r.description
                                })]
                            })
                        }, s))
                    })]
                }), u.jsxs("div", {
                    className: "text-center py-20",
                    style: {
                        backgroundColor: "#A1000F"
                    },
                    children: [u.jsx("h2", {
                        className: "text-4xl font-bold text-white mb-4",
                        children: "CLIENT'S TESTIMONIALS"
                    }), u.jsx("p", {
                        className: "text-xl text-gray-200 mb-12",
                        children: "Real feedback from our satisfied investors"
                    }), u.jsx("div", {
                        className: "flex flex-wrap justify-center gap-4 mb-16",
                        children: t.map((r, s) => u.jsx("div", {
                            className: "group flex-1 min-w-[140px] max-w-[180px]",
                            children: u.jsxs("div", {
                                className: "bg-white rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105",
                                children: [u.jsx("span", {
                                    className: "text-3xl font-bold block mb-2",
                                    style: {
                                        color: "#A1000F"
                                    },
                                    children: r.number
                                }), u.jsx("p", {
                                    className: "text-gray-800 text-sm font-medium leading-tight",
                                    children: r.description
                                })]
                            })
                        }, s))
                    }), u.jsxs("div", {
                        className: "mb-16",
                        children: [u.jsx("h3", {
                            className: "text-2xl font-bold text-white mb-8",
                            children: "Watch Our Success Stories"
                        }), u.jsx("div", {
                            className: "max-w-4xl mx-auto",
                            children: u.jsx("div", {
                                className: "relative w-full",
                                style: {
                                    paddingBottom: "56.25%"
                                },
                                children: u.jsx("iframe", {
                                    src: "https://www.youtube.com/embed/kLsbqyKSoCA",
                                    title: "Gvest Success Stories",
                                    className: "absolute top-0 left-0 w-full h-full rounded-lg shadow-lg",
                                    frameBorder: "0",
                                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                    allowFullScreen: !0
                                })
                            })
                        })]
                    }), u.jsxs("div", {
                        className: "mb-16",
                        children: [u.jsx("h3", {
                            className: "text-2xl font-bold text-white mb-8",
                            children: "Testimonial"
                        }), u.jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto",
                            children: n.map((r, s) => u.jsx("div", {
                                className: "bg-white rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow duration-300",
                                children: u.jsx("img", {
                                    src: r,
                                    alt: `Client testimonial ${s+1}`,
                                    className: "w-full h-auto rounded-lg"
                                })
                            }, s))
                        })]
                    }), u.jsxs("div", {
                        className: "flex justify-center items-center space-x-12 mt-16",
                        children: [u.jsxs("div", {
                            className: "text-center group cursor-pointer",
                            children: [u.jsx("div", {
                                className: "w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-gray-100 transition-colors",
                                children: u.jsx(R1, {
                                    style: {
                                        color: "#A1000F"
                                    },
                                    size: 32
                                })
                            }), u.jsx("p", {
                                className: "text-sm font-medium text-white",
                                children: "Consistent Growth"
                            })]
                        }), u.jsxs("div", {
                            className: "text-center group cursor-pointer",
                            children: [u.jsx("div", {
                                className: "w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-gray-100 transition-colors",
                                children: u.jsx(wg, {
                                    style: {
                                        color: "#A1000F"
                                    },
                                    size: 32
                                })
                            }), u.jsx("p", {
                                className: "text-sm font-medium text-white",
                                children: "Community Driven"
                            })]
                        }), u.jsxs("div", {
                            className: "text-center group cursor-pointer",
                            children: [u.jsx("div", {
                                className: "w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-gray-100 transition-colors",
                                children: u.jsx(w1, {
                                    style: {
                                        color: "#A1000F"
                                    },
                                    size: 32
                                })
                            }), u.jsx("p", {
                                className: "text-sm font-medium text-white",
                                children: "Award Winning"
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    KE = () => u.jsx("section", {
        className: "py-20 bg-gradient-to-br from-green-600 to-yellow-500",
        children: u.jsx("div", {
            className: "container mx-auto px-4",
            children: u.jsxs("div", {
                className: "grid lg:grid-cols-2 gap-12 items-center",
                children: [u.jsxs("div", {
                    className: "text-white space-y-8",
                    children: [u.jsxs("div", {
                        className: "space-y-4",
                        children: [u.jsx("h2", {
                            className: "text-4xl lg:text-5xl font-bold leading-tight",
                            children: "Download the GVEST APP"
                        }), u.jsx("p", {
                            className: "text-xl text-green-100 leading-relaxed",
                            children: "Register and start investing in no time and watch your savings grow under our protection"
                        })]
                    }), u.jsxs("div", {
                        className: "space-y-4",
                        children: [u.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [u.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: u.jsx(Si, {
                                    className: "text-white",
                                    size: 16
                                })
                            }), u.jsx("span", {
                                className: "text-lg",
                                children: "Secure & Encrypted Platform"
                            })]
                        }), u.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [u.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: u.jsx(Si, {
                                    className: "text-white",
                                    size: 16
                                })
                            }), u.jsx("span", {
                                className: "text-lg",
                                children: "Real-time Investment Tracking"
                            })]
                        }), u.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [u.jsx("div", {
                                className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center",
                                children: u.jsx(Si, {
                                    className: "text-white",
                                    size: 16
                                })
                            }), u.jsx("span", {
                                className: "text-lg",
                                children: "24/7 Customer Support"
                            })]
                        })]
                    }), u.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4",
                        children: [u.jsxs(Hn, {
                            className: "bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg",
                            children: [u.jsx(Aa, {
                                className: "mr-2",
                                size: 20
                            }), "Google Play"]
                        }), u.jsxs(Hn, {
                            className: "bg-white hover:bg-gray-100 text-black px-8 py-4 text-lg",
                            children: [u.jsx(Aa, {
                                className: "mr-2",
                                size: 20
                            }), "iOS Store"]
                        })]
                    }), u.jsxs("div", {
                        className: "flex items-center space-x-8 pt-4",
                        children: [u.jsxs("div", {
                            className: "text-center",
                            children: [u.jsx("p", {
                                className: "text-2xl font-bold",
                                children: "50K+"
                            }), u.jsx("p", {
                                className: "text-green-100",
                                children: "Downloads"
                            })]
                        }), u.jsxs("div", {
                            className: "text-center",
                            children: [u.jsx("p", {
                                className: "text-2xl font-bold",
                                children: "4.8★"
                            }), u.jsx("p", {
                                className: "text-green-100",
                                children: "App Rating"
                            })]
                        }), u.jsxs("div", {
                            className: "text-center",
                            children: [u.jsx("p", {
                                className: "text-2xl font-bold",
                                children: "99%"
                            }), u.jsx("p", {
                                className: "text-green-100",
                                children: "Uptime"
                            })]
                        })]
                    })]
                }), u.jsx("div", {
                    className: "relative flex justify-center",
                    children: u.jsxs("div", {
                        className: "relative",
                        children: [u.jsx("div", {
                            className: "w-80 h-96 bg-gray-900 rounded-3xl p-4 shadow-2xl",
                            children: u.jsxs("div", {
                                className: "w-full h-full bg-white rounded-2xl p-4 flex flex-col",
                                children: [u.jsxs("div", {
                                    className: "flex justify-between items-center mb-4",
                                    children: [u.jsx("span", {
                                        className: "text-xs font-medium",
                                        children: "9:41"
                                    }), u.jsxs("div", {
                                        className: "flex space-x-1",
                                        children: [u.jsx("div", {
                                            className: "w-4 h-2 bg-green-500 rounded-sm"
                                        }), u.jsx("div", {
                                            className: "w-4 h-2 bg-green-500 rounded-sm"
                                        }), u.jsx("div", {
                                            className: "w-4 h-2 bg-green-500 rounded-sm"
                                        })]
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex-1 space-y-4",
                                    children: [u.jsxs("div", {
                                        className: "text-center",
                                        children: [u.jsx("div", {
                                            className: "w-16 h-16 bg-gradient-to-br from-green-600 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2",
                                            children: u.jsx(xg, {
                                                className: "text-white",
                                                size: 24
                                            })
                                        }), u.jsx("h3", {
                                            className: "font-bold text-gray-900",
                                            children: "Gvest App"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "bg-gradient-to-r from-green-50 to-yellow-50 p-4 rounded-xl",
                                        children: [u.jsx("p", {
                                            className: "text-sm font-medium text-gray-700",
                                            children: "Portfolio Balance"
                                        }), u.jsx("p", {
                                            className: "text-2xl font-bold text-green-600",
                                            children: "₦1,250,000"
                                        }), u.jsx("p", {
                                            className: "text-xs text-green-600",
                                            children: "+12.5% this month"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "grid grid-cols-2 gap-3",
                                        children: [u.jsx("button", {
                                            className: "bg-green-600 text-white p-3 rounded-lg text-sm font-medium",
                                            children: "Invest"
                                        }), u.jsx("button", {
                                            className: "border border-green-600 text-green-600 p-3 rounded-lg text-sm font-medium",
                                            children: "Withdraw"
                                        })]
                                    })]
                                })]
                            })
                        }), u.jsx("div", {
                            className: "absolute -top-4 -left-4 bg-yellow-400 rounded-full p-3 animate-pulse",
                            children: u.jsx(Si, {
                                className: "text-white",
                                size: 16
                            })
                        }), u.jsx("div", {
                            className: "absolute -bottom-4 -right-4 bg-green-400 rounded-full p-3 animate-pulse",
                            children: u.jsx(Aa, {
                                className: "text-white",
                                size: 16
                            })
                        })]
                    })
                })]
            })
        })
    }),
    Cv = () => u.jsx("footer", {
        id: "footer",
        className: "bg-gray-900 text-white py-16",
        children: u.jsxs("div", {
            className: "container mx-auto px-4",
            children: [u.jsxs("div", {
                className: "grid lg:grid-cols-4 md:grid-cols-2 gap-8",
                children: [u.jsxs("div", {
                    className: "space-y-6",
                    children: [u.jsxs("div", {
                        className: "flex items-center space-x-2",
                        children: [u.jsx("div", {
                            className: "w-10 h-10 rounded-full flex items-center justify-center",
                            style: {
                                backgroundColor: "#A1000F"
                            },
                            children: u.jsx("span", {
                                className: "text-white font-bold text-lg",
                                children: "G"
                            })
                        }), u.jsxs("div", {
                            children: [u.jsx("h1", {
                                className: "text-xl font-bold",
                                children: "Gvest"
                            }), u.jsx("p", {
                                className: "text-xs text-gray-400",
                                children: "Cooperative"
                            })]
                        })]
                    }), u.jsx("p", {
                        className: "text-gray-300 leading-relaxed",
                        children: "Africa's first digital investment cooperative. We make wealth creation simple, smart, and accessible — built on trust, strategy, and community for collective growth and shared financial wisdom."
                    }), u.jsxs("div", {
                        className: "flex space-x-4",
                        children: [u.jsx("a", {
                            href: "https://x.com/gvestglobal?t=Zz4q8kgVIj0ufqW9Psg9jw&s=08",
                            className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-900 transition-colors",
                            children: u.jsx(N1, {
                                size: 20
                            })
                        }), u.jsx("a", {
                            href: "https://www.instagram.com/gvestcapitalglobal?igsh=YXplbmIwbXo1Z2sy",
                            className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-900 transition-colors",
                            children: u.jsx(_1, {
                                size: 20
                            })
                        }), u.jsx("a", {
                            href: "https://www.facebook.com/gvestng",
                            className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-900 transition-colors",
                            children: u.jsx(C1, {
                                size: 20
                            })
                        })]
                    })]
                }), u.jsxs("div", {
                    children: [u.jsx("h3", {
                        className: "text-lg font-semibold mb-6",
                        children: "Company"
                    }), u.jsxs("ul", {
                        className: "space-y-3",
                        children: [u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#about",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "About Us"
                            })
                        }), u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "Events"
                            })
                        })]
                    })]
                }), u.jsxs("div", {
                    children: [u.jsx("h3", {
                        className: "text-lg font-semibold mb-6",
                        children: "Support"
                    }), u.jsxs("ul", {
                        className: "space-y-3",
                        children: [u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "FAQs"
                            })
                        }), u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "Privacy Policy"
                            })
                        }), u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "Help"
                            })
                        }), u.jsx("li", {
                            children: u.jsx("a", {
                                href: "#footer",
                                className: "text-gray-300 hover:text-red-400 transition-colors",
                                children: "Contact Us"
                            })
                        })]
                    })]
                }), u.jsxs("div", {
                    children: [u.jsx("h3", {
                        className: "text-lg font-semibold mb-6",
                        children: "Contact"
                    }), u.jsxs("div", {
                        className: "space-y-4",
                        children: [u.jsxs("div", {
                            className: "flex items-start space-x-3",
                            children: [u.jsx(vg, {
                                style: {
                                    color: "#A1000F"
                                },
                                className: "mt-1",
                                size: 20
                            }), u.jsxs("div", {
                                children: [u.jsx("p", {
                                    className: "text-gray-300",
                                    children: "Joe Faraday Street,"
                                }), u.jsx("p", {
                                    className: "text-gray-300",
                                    children: "Mojisola Onikoyi Estate,"
                                }), u.jsx("p", {
                                    className: "text-gray-300",
                                    children: "Ikoyi, Lagos State."
                                })]
                            })]
                        }), u.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [u.jsx(yg, {
                                style: {
                                    color: "#A1000F"
                                },
                                size: 20
                            }), u.jsxs("div", {
                                children: [u.jsx("p", {
                                    className: "text-gray-300",
                                    children: "+234 809 225 5133"
                                }), u.jsx("p", {
                                    className: "text-gray-300",
                                    children: "+234 809 999 0864 (Whatsapp)"
                                })]
                            })]
                        }), u.jsxs("div", {
                            className: "flex items-center space-x-3",
                            children: [u.jsx(gg, {
                                style: {
                                    color: "#A1000F"
                                },
                                size: 20
                            }), u.jsx("p", {
                                className: "text-gray-300",
                                children: "invest@gvestglobal.com"
                            })]
                        })]
                    })]
                })]
            }), u.jsx("div", {
                className: "border-t border-gray-800 mt-12 pt-8",
                children: u.jsxs("div", {
                    className: "flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0",
                    children: [u.jsx("p", {
                        className: "text-gray-400 text-sm",
                        children: "Copyright © 2025. Created by Gtext Holdings"
                    }), u.jsx("p", {
                        className: "text-gray-400 text-sm",
                        children: "This website uses cookies to enhance the user experience."
                    })]
                })
            })]
        })
    }),
    GE = [{
        name: "Dr Stephen Akintayo",
        image: "/lovable-uploads/drstephen.jpeg",
        role: "Chairman, GText Holdings"
    }, {
        name: "Mr Rana Ijaz",
        image: "/lovable-uploads/rana.jpeg",
        role: "GCEO, GText Holdings"
    }, {
        name: "Bukola Lukan",
        image: "/lovable-uploads/bukky.jpeg",
        role: "GCOO, GText Holdings"
    }, {
        name: "Farouq Usman",
        image: "/lovable-uploads/faruq.png",
        role: "MD Gvest"
    }, {
        name: "Tonye Ajuboye",
        image: "/lovable-uploads/toye.jpeg",
        role: "GM Gvest"
    }, {
        name: "Esther Onoba",
        image: "/lovable-uploads/esther.jpeg",
        role: "Head of Legal"
    }],
    YE = () => u.jsx("section", {
        className: "py-20 bg-gradient-to-br from-green-600 to-yellow-500",
        children: u.jsxs("div", {
            className: "container mx-auto px-4",
            children: [u.jsx("h2", {
                className: "text-4xl lg:text-5xl font-bold text-white mb-12 text-center",
                children: "Meet Our Team"
            }), u.jsx("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10",
                children: GE.map((e, t) => u.jsxs("div", {
                    className: "bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center",
                    children: [u.jsx("img", {
                        src: e.image,
                        alt: e.name,
                        className: "w-32 h-32 object-cover rounded-full mb-4 border-4 border-green-500"
                    }), u.jsx("h3", {
                        className: "text-2xl font-bold text-gray-900 mb-2",
                        children: e.name
                    }), u.jsx("p", {
                        className: "text-green-700 font-medium",
                        children: e.role
                    })]
                }, t))
            })]
        })
    }),
    qE = () => u.jsxs("div", {
        className: "min-h-screen",
        children: [u.jsx(Ev, {}), u.jsx(UE, {}), u.jsx(HE, {}), u.jsx(QE, {}), u.jsx(KE, {}), u.jsx(YE, {}), u.jsx(Cv, {})]
    }),
    Ui = x.forwardRef(({
        className: e,
        type: t,
        ...n
    }, r) => u.jsx("input", {
        type: t,
        className: Te("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
        ref: r,
        ...n
    }));
Ui.displayName = "Input";
const Nv = x.forwardRef(({
    className: e,
    ...t
}, n) => u.jsx("textarea", {
    className: Te("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
    ref: n,
    ...t
}));
Nv.displayName = "Textarea";
var Xo = e => e.type === "checkbox",
    gr = e => e instanceof Date,
    qe = e => e == null;
const kv = e => typeof e == "object";
var Pe = e => !qe(e) && !Array.isArray(e) && kv(e) && !gr(e),
    jv = e => Pe(e) && e.target ? Xo(e.target) ? e.target.checked : e.target.value : e,
    XE = e => e.substring(0, e.search(/\.\d+(\.|$)/)) || e,
    Pv = (e, t) => e.has(XE(t)),
    ZE = e => {
        const t = e.constructor && e.constructor.prototype;
        return Pe(t) && t.hasOwnProperty("isPrototypeOf")
    },
    ud = typeof window < "u" && typeof window.HTMLElement < "u" && typeof document < "u";

function rt(e) {
    let t;
    const n = Array.isArray(e);
    if (e instanceof Date) t = new Date(e);
    else if (e instanceof Set) t = new Set(e);
    else if (!(ud && (e instanceof Blob || e instanceof FileList)) && (n || Pe(e)))
        if (t = n ? [] : {}, !n && !ZE(e)) t = e;
        else
            for (const r in e) e.hasOwnProperty(r) && (t[r] = rt(e[r]));
    else return e;
    return t
}
var Zl = e => Array.isArray(e) ? e.filter(Boolean) : [],
    ke = e => e === void 0,
    $ = (e, t, n) => {
        if (!t || !Pe(e)) return n;
        const r = Zl(t.split(/[,[\].]+?/)).reduce((s, o) => qe(s) ? s : s[o], e);
        return ke(r) || r === e ? ke(e[t]) ? n : e[t] : r
    },
    St = e => typeof e == "boolean",
    cd = e => /^\w*$/.test(e),
    Tv = e => Zl(e.replace(/["|']|\]/g, "").split(/\.|\[/)),
    ue = (e, t, n) => {
        let r = -1;
        const s = cd(t) ? [t] : Tv(t),
            o = s.length,
            i = o - 1;
        for (; ++r < o;) {
            const l = s[r];
            let a = n;
            if (r !== i) {
                const c = e[l];
                a = Pe(c) || Array.isArray(c) ? c : isNaN(+s[r + 1]) ? {} : []
            }
            if (l === "__proto__") return;
            e[l] = a, e = e[l]
        }
        return e
    };
const bl = {
        BLUR: "blur",
        FOCUS_OUT: "focusout",
        CHANGE: "change"
    },
    Lt = {
        onBlur: "onBlur",
        onChange: "onChange",
        onSubmit: "onSubmit",
        onTouched: "onTouched",
        all: "all"
    },
    un = {
        max: "max",
        min: "min",
        maxLength: "maxLength",
        minLength: "minLength",
        pattern: "pattern",
        required: "required",
        validate: "validate"
    },
    Rv = A.createContext(null),
    Jl = () => A.useContext(Rv),
    JE = e => {
        const {
            children: t,
            ...n
        } = e;
        return A.createElement(Rv.Provider, {
            value: n
        }, t)
    };
var _v = (e, t, n, r = !0) => {
        const s = {
            defaultValues: t._defaultValues
        };
        for (const o in e) Object.defineProperty(s, o, {
            get: () => {
                const i = o;
                return t._proxyFormState[i] !== Lt.all && (t._proxyFormState[i] = !r || Lt.all), n && (n[i] = !0), e[i]
            }
        });
        return s
    },
    st = e => Pe(e) && !Object.keys(e).length,
    Av = (e, t, n, r) => {
        n(e);
        const {
            name: s,
            ...o
        } = e;
        return st(o) || Object.keys(o).length >= Object.keys(t).length || Object.keys(o).find(i => t[i] === (!r || Lt.all))
    },
    mo = e => Array.isArray(e) ? e : [e],
    Ov = (e, t, n) => !e || !t || e === t || mo(e).some(r => r && (n ? r === t : r.startsWith(t) || t.startsWith(r)));

function dd(e) {
    const t = A.useRef(e);
    t.current = e, A.useEffect(() => {
        const n = !e.disabled && t.current.subject && t.current.subject.subscribe({
            next: t.current.next
        });
        return () => {
            n && n.unsubscribe()
        }
    }, [e.disabled])
}

function eC(e) {
    const t = Jl(),
        {
            control: n = t.control,
            disabled: r,
            name: s,
            exact: o
        } = e || {},
        [i, l] = A.useState(n._formState),
        a = A.useRef(!0),
        c = A.useRef({
            isDirty: !1,
            isLoading: !1,
            dirtyFields: !1,
            touchedFields: !1,
            validatingFields: !1,
            isValidating: !1,
            isValid: !1,
            errors: !1
        }),
        p = A.useRef(s);
    return p.current = s, dd({
        disabled: r,
        next: f => a.current && Ov(p.current, f.name, o) && Av(f, c.current, n._updateFormState) && l({ ...n._formState,
            ...f
        }),
        subject: n._subjects.state
    }), A.useEffect(() => (a.current = !0, c.current.isValid && n._updateValid(!0), () => {
        a.current = !1
    }), [n]), _v(i, n, c.current, !1)
}
var en = e => typeof e == "string",
    Fv = (e, t, n, r, s) => en(e) ? (r && t.watch.add(e), $(n, e, s)) : Array.isArray(e) ? e.map(o => (r && t.watch.add(o), $(n, o))) : (r && (t.watchAll = !0), n);

function tC(e) {
    const t = Jl(),
        {
            control: n = t.control,
            name: r,
            defaultValue: s,
            disabled: o,
            exact: i
        } = e || {},
        l = A.useRef(r);
    l.current = r, dd({
        disabled: o,
        subject: n._subjects.values,
        next: p => {
            Ov(l.current, p.name, i) && c(rt(Fv(l.current, n._names, p.values || n._formValues, !1, s)))
        }
    });
    const [a, c] = A.useState(n._getWatch(r, s));
    return A.useEffect(() => n._removeUnmounted()), a
}

function nC(e) {
    const t = Jl(),
        {
            name: n,
            disabled: r,
            control: s = t.control,
            shouldUnregister: o
        } = e,
        i = Pv(s._names.array, n),
        l = tC({
            control: s,
            name: n,
            defaultValue: $(s._formValues, n, $(s._defaultValues, n, e.defaultValue)),
            exact: !0
        }),
        a = eC({
            control: s,
            name: n,
            exact: !0
        }),
        c = A.useRef(s.register(n, { ...e.rules,
            value: l,
            ...St(e.disabled) ? {
                disabled: e.disabled
            } : {}
        }));
    return A.useEffect(() => {
        const p = s._options.shouldUnregister || o,
            f = (d, y) => {
                const w = $(s._fields, d);
                w && w._f && (w._f.mount = y)
            };
        if (f(n, !0), p) {
            const d = rt($(s._options.defaultValues, n));
            ue(s._defaultValues, n, d), ke($(s._formValues, n)) && ue(s._formValues, n, d)
        }
        return () => {
            (i ? p && !s._state.action : p) ? s.unregister(n): f(n, !1)
        }
    }, [n, s, i, o]), A.useEffect(() => {
        $(s._fields, n) && s._updateDisabledField({
            disabled: r,
            fields: s._fields,
            name: n,
            value: $(s._fields, n)._f.value
        })
    }, [r, n, s]), {
        field: {
            name: n,
            value: l,
            ...St(r) || a.disabled ? {
                disabled: a.disabled || r
            } : {},
            onChange: A.useCallback(p => c.current.onChange({
                target: {
                    value: jv(p),
                    name: n
                },
                type: bl.CHANGE
            }), [n]),
            onBlur: A.useCallback(() => c.current.onBlur({
                target: {
                    value: $(s._formValues, n),
                    name: n
                },
                type: bl.BLUR
            }), [n, s]),
            ref: A.useCallback(p => {
                const f = $(s._fields, n);
                f && p && (f._f.ref = {
                    focus: () => p.focus(),
                    select: () => p.select(),
                    setCustomValidity: d => p.setCustomValidity(d),
                    reportValidity: () => p.reportValidity()
                })
            }, [s._fields, n])
        },
        formState: a,
        fieldState: Object.defineProperties({}, {
            invalid: {
                enumerable: !0,
                get: () => !!$(a.errors, n)
            },
            isDirty: {
                enumerable: !0,
                get: () => !!$(a.dirtyFields, n)
            },
            isTouched: {
                enumerable: !0,
                get: () => !!$(a.touchedFields, n)
            },
            isValidating: {
                enumerable: !0,
                get: () => !!$(a.validatingFields, n)
            },
            error: {
                enumerable: !0,
                get: () => $(a.errors, n)
            }
        })
    }
}
const rC = e => e.render(nC(e));
var sC = (e, t, n, r, s) => t ? { ...n[e],
        types: { ...n[e] && n[e].types ? n[e].types : {},
            [r]: s || !0
        }
    } : {},
    ip = e => ({
        isOnSubmit: !e || e === Lt.onSubmit,
        isOnBlur: e === Lt.onBlur,
        isOnChange: e === Lt.onChange,
        isOnAll: e === Lt.all,
        isOnTouch: e === Lt.onTouched
    }),
    lp = (e, t, n) => !n && (t.watchAll || t.watch.has(e) || [...t.watch].some(r => e.startsWith(r) && /^\.\w+/.test(e.slice(r.length))));
const go = (e, t, n, r) => {
    for (const s of n || Object.keys(e)) {
        const o = $(e, s);
        if (o) {
            const {
                _f: i,
                ...l
            } = o;
            if (i) {
                if (i.refs && i.refs[0] && t(i.refs[0], s) && !r) return !0;
                if (i.ref && t(i.ref, i.name) && !r) return !0;
                if (go(l, t)) break
            } else if (Pe(l) && go(l, t)) break
        }
    }
};
var oC = (e, t, n) => {
        const r = mo($(e, n));
        return ue(r, "root", t[n]), ue(e, n, r), e
    },
    fd = e => e.type === "file",
    mn = e => typeof e == "function",
    Sl = e => {
        if (!ud) return !1;
        const t = e ? e.ownerDocument : 0;
        return e instanceof(t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement)
    },
    Bi = e => en(e),
    pd = e => e.type === "radio",
    El = e => e instanceof RegExp;
const ap = {
        value: !1,
        isValid: !1
    },
    up = {
        value: !0,
        isValid: !0
    };
var Mv = e => {
    if (Array.isArray(e)) {
        if (e.length > 1) {
            const t = e.filter(n => n && n.checked && !n.disabled).map(n => n.value);
            return {
                value: t,
                isValid: !!t.length
            }
        }
        return e[0].checked && !e[0].disabled ? e[0].attributes && !ke(e[0].attributes.value) ? ke(e[0].value) || e[0].value === "" ? up : {
            value: e[0].value,
            isValid: !0
        } : up : ap
    }
    return ap
};
const cp = {
    isValid: !1,
    value: null
};
var Lv = e => Array.isArray(e) ? e.reduce((t, n) => n && n.checked && !n.disabled ? {
    isValid: !0,
    value: n.value
} : t, cp) : cp;

function dp(e, t, n = "validate") {
    if (Bi(e) || Array.isArray(e) && e.every(Bi) || St(e) && !e) return {
        type: n,
        message: Bi(e) ? e : "",
        ref: t
    }
}
var Dr = e => Pe(e) && !El(e) ? e : {
        value: e,
        message: ""
    },
    fp = async (e, t, n, r, s) => {
        const {
            ref: o,
            refs: i,
            required: l,
            maxLength: a,
            minLength: c,
            min: p,
            max: f,
            pattern: d,
            validate: y,
            name: w,
            valueAsNumber: v,
            mount: b,
            disabled: m
        } = e._f, h = $(t, w);
        if (!b || m) return {};
        const g = i ? i[0] : o,
            E = O => {
                r && g.reportValidity && (g.setCustomValidity(St(O) ? "" : O || ""), g.reportValidity())
            },
            C = {},
            j = pd(o),
            T = Xo(o),
            R = j || T,
            B = (v || fd(o)) && ke(o.value) && ke(h) || Sl(o) && o.value === "" || h === "" || Array.isArray(h) && !h.length,
            I = sC.bind(null, w, n, C),
            X = (O, U, L, G = un.maxLength, K = un.minLength) => {
                const Z = O ? U : L;
                C[w] = {
                    type: O ? G : K,
                    message: Z,
                    ref: o,
                    ...I(O ? G : K, Z)
                }
            };
        if (s ? !Array.isArray(h) || !h.length : l && (!R && (B || qe(h)) || St(h) && !h || T && !Mv(i).isValid || j && !Lv(i).isValid)) {
            const {
                value: O,
                message: U
            } = Bi(l) ? {
                value: !!l,
                message: l
            } : Dr(l);
            if (O && (C[w] = {
                    type: un.required,
                    message: U,
                    ref: g,
                    ...I(un.required, U)
                }, !n)) return E(U), C
        }
        if (!B && (!qe(p) || !qe(f))) {
            let O, U;
            const L = Dr(f),
                G = Dr(p);
            if (!qe(h) && !isNaN(h)) {
                const K = o.valueAsNumber || h && +h;
                qe(L.value) || (O = K > L.value), qe(G.value) || (U = K < G.value)
            } else {
                const K = o.valueAsDate || new Date(h),
                    Z = Q => new Date(new Date().toDateString() + " " + Q),
                    k = o.type == "time",
                    D = o.type == "week";
                en(L.value) && h && (O = k ? Z(h) > Z(L.value) : D ? h > L.value : K > new Date(L.value)), en(G.value) && h && (U = k ? Z(h) < Z(G.value) : D ? h < G.value : K < new Date(G.value))
            }
            if ((O || U) && (X(!!O, L.message, G.message, un.max, un.min), !n)) return E(C[w].message), C
        }
        if ((a || c) && !B && (en(h) || s && Array.isArray(h))) {
            const O = Dr(a),
                U = Dr(c),
                L = !qe(O.value) && h.length > +O.value,
                G = !qe(U.value) && h.length < +U.value;
            if ((L || G) && (X(L, O.message, U.message), !n)) return E(C[w].message), C
        }
        if (d && !B && en(h)) {
            const {
                value: O,
                message: U
            } = Dr(d);
            if (El(O) && !h.match(O) && (C[w] = {
                    type: un.pattern,
                    message: U,
                    ref: o,
                    ...I(un.pattern, U)
                }, !n)) return E(U), C
        }
        if (y) {
            if (mn(y)) {
                const O = await y(h, t),
                    U = dp(O, g);
                if (U && (C[w] = { ...U,
                        ...I(un.validate, U.message)
                    }, !n)) return E(U.message), C
            } else if (Pe(y)) {
                let O = {};
                for (const U in y) {
                    if (!st(O) && !n) break;
                    const L = dp(await y[U](h, t), g, U);
                    L && (O = { ...L,
                        ...I(U, L.message)
                    }, E(L.message), n && (C[w] = O))
                }
                if (!st(O) && (C[w] = {
                        ref: g,
                        ...O
                    }, !n)) return C
            }
        }
        return E(!0), C
    };

function iC(e, t) {
    const n = t.slice(0, -1).length;
    let r = 0;
    for (; r < n;) e = ke(e) ? r++ : e[t[r++]];
    return e
}

function lC(e) {
    for (const t in e)
        if (e.hasOwnProperty(t) && !ke(e[t])) return !1;
    return !0
}

function Ae(e, t) {
    const n = Array.isArray(t) ? t : cd(t) ? [t] : Tv(t),
        r = n.length === 1 ? e : iC(e, n),
        s = n.length - 1,
        o = n[s];
    return r && delete r[o], s !== 0 && (Pe(r) && st(r) || Array.isArray(r) && lC(r)) && Ae(e, n.slice(0, -1)), e
}
var Ia = () => {
        let e = [];
        return {
            get observers() {
                return e
            },
            next: s => {
                for (const o of e) o.next && o.next(s)
            },
            subscribe: s => (e.push(s), {
                unsubscribe: () => {
                    e = e.filter(o => o !== s)
                }
            }),
            unsubscribe: () => {
                e = []
            }
        }
    },
    Yu = e => qe(e) || !kv(e);

function Ln(e, t) {
    if (Yu(e) || Yu(t)) return e === t;
    if (gr(e) && gr(t)) return e.getTime() === t.getTime();
    const n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (const s of n) {
        const o = e[s];
        if (!r.includes(s)) return !1;
        if (s !== "ref") {
            const i = t[s];
            if (gr(o) && gr(i) || Pe(o) && Pe(i) || Array.isArray(o) && Array.isArray(i) ? !Ln(o, i) : o !== i) return !1
        }
    }
    return !0
}
var Dv = e => e.type === "select-multiple",
    aC = e => pd(e) || Xo(e),
    za = e => Sl(e) && e.isConnected,
    Iv = e => {
        for (const t in e)
            if (mn(e[t])) return !0;
        return !1
    };

function Cl(e, t = {}) {
    const n = Array.isArray(e);
    if (Pe(e) || n)
        for (const r in e) Array.isArray(e[r]) || Pe(e[r]) && !Iv(e[r]) ? (t[r] = Array.isArray(e[r]) ? [] : {}, Cl(e[r], t[r])) : qe(e[r]) || (t[r] = !0);
    return t
}

function zv(e, t, n) {
    const r = Array.isArray(e);
    if (Pe(e) || r)
        for (const s in e) Array.isArray(e[s]) || Pe(e[s]) && !Iv(e[s]) ? ke(t) || Yu(n[s]) ? n[s] = Array.isArray(e[s]) ? Cl(e[s], []) : { ...Cl(e[s])
        } : zv(e[s], qe(t) ? {} : t[s], n[s]) : n[s] = !Ln(e[s], t[s]);
    return n
}
var Qs = (e, t) => zv(e, t, Cl(t)),
    $v = (e, {
        valueAsNumber: t,
        valueAsDate: n,
        setValueAs: r
    }) => ke(e) ? e : t ? e === "" ? NaN : e && +e : n && en(e) ? new Date(e) : r ? r(e) : e;

function $a(e) {
    const t = e.ref;
    if (!(e.refs ? e.refs.every(n => n.disabled) : t.disabled)) return fd(t) ? t.files : pd(t) ? Lv(e.refs).value : Dv(t) ? [...t.selectedOptions].map(({
        value: n
    }) => n) : Xo(t) ? Mv(e.refs).value : $v(ke(t.value) ? e.ref.value : t.value, e)
}
var uC = (e, t, n, r) => {
        const s = {};
        for (const o of e) {
            const i = $(t, o);
            i && ue(s, o, i._f)
        }
        return {
            criteriaMode: n,
            names: [...e],
            fields: s,
            shouldUseNativeValidation: r
        }
    },
    Ks = e => ke(e) ? e : El(e) ? e.source : Pe(e) ? El(e.value) ? e.value.source : e.value : e;
const pp = "AsyncFunction";
var cC = e => (!e || !e.validate) && !!(mn(e.validate) && e.validate.constructor.name === pp || Pe(e.validate) && Object.values(e.validate).find(t => t.constructor.name === pp)),
    dC = e => e.mount && (e.required || e.min || e.max || e.maxLength || e.minLength || e.pattern || e.validate);

function hp(e, t, n) {
    const r = $(e, n);
    if (r || cd(n)) return {
        error: r,
        name: n
    };
    const s = n.split(".");
    for (; s.length;) {
        const o = s.join("."),
            i = $(t, o),
            l = $(e, o);
        if (i && !Array.isArray(i) && n !== o) return {
            name: n
        };
        if (l && l.type) return {
            name: o,
            error: l
        };
        s.pop()
    }
    return {
        name: n
    }
}
var fC = (e, t, n, r, s) => s.isOnAll ? !1 : !n && s.isOnTouch ? !(t || e) : (n ? r.isOnBlur : s.isOnBlur) ? !e : (n ? r.isOnChange : s.isOnChange) ? e : !0,
    pC = (e, t) => !Zl($(e, t)).length && Ae(e, t);
const hC = {
    mode: Lt.onSubmit,
    reValidateMode: Lt.onChange,
    shouldFocusError: !0
};

function mC(e = {}) {
    let t = { ...hC,
            ...e
        },
        n = {
            submitCount: 0,
            isDirty: !1,
            isLoading: mn(t.defaultValues),
            isValidating: !1,
            isSubmitted: !1,
            isSubmitting: !1,
            isSubmitSuccessful: !1,
            isValid: !1,
            touchedFields: {},
            dirtyFields: {},
            validatingFields: {},
            errors: t.errors || {},
            disabled: t.disabled || !1
        },
        r = {},
        s = Pe(t.defaultValues) || Pe(t.values) ? rt(t.defaultValues || t.values) || {} : {},
        o = t.shouldUnregister ? {} : rt(s),
        i = {
            action: !1,
            mount: !1,
            watch: !1
        },
        l = {
            mount: new Set,
            unMount: new Set,
            array: new Set,
            watch: new Set
        },
        a, c = 0;
    const p = {
            isDirty: !1,
            dirtyFields: !1,
            validatingFields: !1,
            touchedFields: !1,
            isValidating: !1,
            isValid: !1,
            errors: !1
        },
        f = {
            values: Ia(),
            array: Ia(),
            state: Ia()
        },
        d = ip(t.mode),
        y = ip(t.reValidateMode),
        w = t.criteriaMode === Lt.all,
        v = S => N => {
            clearTimeout(c), c = setTimeout(S, N)
        },
        b = async S => {
            if (!e.disabled && (p.isValid || S)) {
                const N = t.resolver ? st((await R()).errors) : await I(r, !0);
                N !== n.isValid && f.state.next({
                    isValid: N
                })
            }
        },
        m = (S, N) => {
            !e.disabled && (p.isValidating || p.validatingFields) && ((S || Array.from(l.mount)).forEach(P => {
                P && (N ? ue(n.validatingFields, P, N) : Ae(n.validatingFields, P))
            }), f.state.next({
                validatingFields: n.validatingFields,
                isValidating: !st(n.validatingFields)
            }))
        },
        h = (S, N = [], P, V, z = !0, M = !0) => {
            if (V && P && !e.disabled) {
                if (i.action = !0, M && Array.isArray($(r, S))) {
                    const q = P($(r, S), V.argA, V.argB);
                    z && ue(r, S, q)
                }
                if (M && Array.isArray($(n.errors, S))) {
                    const q = P($(n.errors, S), V.argA, V.argB);
                    z && ue(n.errors, S, q), pC(n.errors, S)
                }
                if (p.touchedFields && M && Array.isArray($(n.touchedFields, S))) {
                    const q = P($(n.touchedFields, S), V.argA, V.argB);
                    z && ue(n.touchedFields, S, q)
                }
                p.dirtyFields && (n.dirtyFields = Qs(s, o)), f.state.next({
                    name: S,
                    isDirty: O(S, N),
                    dirtyFields: n.dirtyFields,
                    errors: n.errors,
                    isValid: n.isValid
                })
            } else ue(o, S, N)
        },
        g = (S, N) => {
            ue(n.errors, S, N), f.state.next({
                errors: n.errors
            })
        },
        E = S => {
            n.errors = S, f.state.next({
                errors: n.errors,
                isValid: !1
            })
        },
        C = (S, N, P, V) => {
            const z = $(r, S);
            if (z) {
                const M = $(o, S, ke(P) ? $(s, S) : P);
                ke(M) || V && V.defaultChecked || N ? ue(o, S, N ? M : $a(z._f)) : G(S, M), i.mount && b()
            }
        },
        j = (S, N, P, V, z) => {
            let M = !1,
                q = !1;
            const J = {
                name: S
            };
            if (!e.disabled) {
                const Ee = !!($(r, S) && $(r, S)._f && $(r, S)._f.disabled);
                if (!P || V) {
                    p.isDirty && (q = n.isDirty, n.isDirty = J.isDirty = O(), M = q !== J.isDirty);
                    const pe = Ee || Ln($(s, S), N);
                    q = !!(!Ee && $(n.dirtyFields, S)), pe || Ee ? Ae(n.dirtyFields, S) : ue(n.dirtyFields, S, !0), J.dirtyFields = n.dirtyFields, M = M || p.dirtyFields && q !== !pe
                }
                if (P) {
                    const pe = $(n.touchedFields, S);
                    pe || (ue(n.touchedFields, S, P), J.touchedFields = n.touchedFields, M = M || p.touchedFields && pe !== P)
                }
                M && z && f.state.next(J)
            }
            return M ? J : {}
        },
        T = (S, N, P, V) => {
            const z = $(n.errors, S),
                M = p.isValid && St(N) && n.isValid !== N;
            if (e.delayError && P ? (a = v(() => g(S, P)), a(e.delayError)) : (clearTimeout(c), a = null, P ? ue(n.errors, S, P) : Ae(n.errors, S)), (P ? !Ln(z, P) : z) || !st(V) || M) {
                const q = { ...V,
                    ...M && St(N) ? {
                        isValid: N
                    } : {},
                    errors: n.errors,
                    name: S
                };
                n = { ...n,
                    ...q
                }, f.state.next(q)
            }
        },
        R = async S => {
            m(S, !0);
            const N = await t.resolver(o, t.context, uC(S || l.mount, r, t.criteriaMode, t.shouldUseNativeValidation));
            return m(S), N
        },
        B = async S => {
            const {
                errors: N
            } = await R(S);
            if (S)
                for (const P of S) {
                    const V = $(N, P);
                    V ? ue(n.errors, P, V) : Ae(n.errors, P)
                } else n.errors = N;
            return N
        },
        I = async (S, N, P = {
            valid: !0
        }) => {
            for (const V in S) {
                const z = S[V];
                if (z) {
                    const {
                        _f: M,
                        ...q
                    } = z;
                    if (M) {
                        const J = l.array.has(M.name),
                            Ee = z._f && cC(z._f);
                        Ee && p.validatingFields && m([V], !0);
                        const pe = await fp(z, o, w, t.shouldUseNativeValidation && !N, J);
                        if (Ee && p.validatingFields && m([V]), pe[M.name] && (P.valid = !1, N)) break;
                        !N && ($(pe, M.name) ? J ? oC(n.errors, pe, M.name) : ue(n.errors, M.name, pe[M.name]) : Ae(n.errors, M.name))
                    }!st(q) && await I(q, N, P)
                }
            }
            return P.valid
        },
        X = () => {
            for (const S of l.unMount) {
                const N = $(r, S);
                N && (N._f.refs ? N._f.refs.every(P => !za(P)) : !za(N._f.ref)) && oe(S)
            }
            l.unMount = new Set
        },
        O = (S, N) => !e.disabled && (S && N && ue(o, S, N), !Ln(W(), s)),
        U = (S, N, P) => Fv(S, l, { ...i.mount ? o : ke(N) ? s : en(S) ? {
                [S]: N
            } : N
        }, P, N),
        L = S => Zl($(i.mount ? o : s, S, e.shouldUnregister ? $(s, S, []) : [])),
        G = (S, N, P = {}) => {
            const V = $(r, S);
            let z = N;
            if (V) {
                const M = V._f;
                M && (!M.disabled && ue(o, S, $v(N, M)), z = Sl(M.ref) && qe(N) ? "" : N, Dv(M.ref) ? [...M.ref.options].forEach(q => q.selected = z.includes(q.value)) : M.refs ? Xo(M.ref) ? M.refs.length > 1 ? M.refs.forEach(q => (!q.defaultChecked || !q.disabled) && (q.checked = Array.isArray(z) ? !!z.find(J => J === q.value) : z === q.value)) : M.refs[0] && (M.refs[0].checked = !!z) : M.refs.forEach(q => q.checked = q.value === z) : fd(M.ref) ? M.ref.value = "" : (M.ref.value = z, M.ref.type || f.values.next({
                    name: S,
                    values: { ...o
                    }
                })))
            }(P.shouldDirty || P.shouldTouch) && j(S, z, P.shouldTouch, P.shouldDirty, !0), P.shouldValidate && Q(S)
        },
        K = (S, N, P) => {
            for (const V in N) {
                const z = N[V],
                    M = `${S}.${V}`,
                    q = $(r, M);
                (l.array.has(S) || Pe(z) || q && !q._f) && !gr(z) ? K(M, z, P) : G(M, z, P)
            }
        },
        Z = (S, N, P = {}) => {
            const V = $(r, S),
                z = l.array.has(S),
                M = rt(N);
            ue(o, S, M), z ? (f.array.next({
                name: S,
                values: { ...o
                }
            }), (p.isDirty || p.dirtyFields) && P.shouldDirty && f.state.next({
                name: S,
                dirtyFields: Qs(s, o),
                isDirty: O(S, M)
            })) : V && !V._f && !qe(M) ? K(S, M, P) : G(S, M, P), lp(S, l) && f.state.next({ ...n
            }), f.values.next({
                name: i.mount ? S : void 0,
                values: { ...o
                }
            })
        },
        k = async S => {
            i.mount = !0;
            const N = S.target;
            let P = N.name,
                V = !0;
            const z = $(r, P),
                M = () => N.type ? $a(z._f) : jv(S),
                q = J => {
                    V = Number.isNaN(J) || gr(J) && isNaN(J.getTime()) || Ln(J, $(o, P, J))
                };
            if (z) {
                let J, Ee;
                const pe = M(),
                    Ht = S.type === bl.BLUR || S.type === bl.FOCUS_OUT,
                    kn = !dC(z._f) && !t.resolver && !$(n.errors, P) && !z._f.deps || fC(Ht, $(n.touchedFields, P), n.isSubmitted, y, d),
                    Fr = lp(P, l, Ht);
                ue(o, P, pe), Ht ? (z._f.onBlur && z._f.onBlur(S), a && a(0)) : z._f.onChange && z._f.onChange(S);
                const Fs = j(P, pe, Ht, !1),
                    Jo = !st(Fs) || Fr;
                if (!Ht && f.values.next({
                        name: P,
                        type: S.type,
                        values: { ...o
                        }
                    }), kn) return p.isValid && (e.mode === "onBlur" ? Ht && b() : b()), Jo && f.state.next({
                    name: P,
                    ...Fr ? {} : Fs
                });
                if (!Ht && Fr && f.state.next({ ...n
                    }), t.resolver) {
                    const {
                        errors: Ms
                    } = await R([P]);
                    if (q(pe), V) {
                        const ta = hp(n.errors, r, P),
                            Mr = hp(Ms, r, ta.name || P);
                        J = Mr.error, P = Mr.name, Ee = st(Ms)
                    }
                } else m([P], !0), J = (await fp(z, o, w, t.shouldUseNativeValidation))[P], m([P]), q(pe), V && (J ? Ee = !1 : p.isValid && (Ee = await I(r, !0)));
                V && (z._f.deps && Q(z._f.deps), T(P, Ee, J, Fs))
            }
        },
        D = (S, N) => {
            if ($(n.errors, N) && S.focus) return S.focus(), 1
        },
        Q = async (S, N = {}) => {
            let P, V;
            const z = mo(S);
            if (t.resolver) {
                const M = await B(ke(S) ? S : z);
                P = st(M), V = S ? !z.some(q => $(M, q)) : P
            } else S ? (V = (await Promise.all(z.map(async M => {
                const q = $(r, M);
                return await I(q && q._f ? {
                    [M]: q
                } : q)
            }))).every(Boolean), !(!V && !n.isValid) && b()) : V = P = await I(r);
            return f.state.next({ ...!en(S) || p.isValid && P !== n.isValid ? {} : {
                    name: S
                },
                ...t.resolver || !S ? {
                    isValid: P
                } : {},
                errors: n.errors
            }), N.shouldFocus && !V && go(r, D, S ? z : l.mount), V
        },
        W = S => {
            const N = { ...i.mount ? o : s
            };
            return ke(S) ? N : en(S) ? $(N, S) : S.map(P => $(N, P))
        },
        Y = (S, N) => ({
            invalid: !!$((N || n).errors, S),
            isDirty: !!$((N || n).dirtyFields, S),
            error: $((N || n).errors, S),
            isValidating: !!$(n.validatingFields, S),
            isTouched: !!$((N || n).touchedFields, S)
        }),
        re = S => {
            S && mo(S).forEach(N => Ae(n.errors, N)), f.state.next({
                errors: S ? n.errors : {}
            })
        },
        ce = (S, N, P) => {
            const V = ($(r, S, {
                    _f: {}
                })._f || {}).ref,
                z = $(n.errors, S) || {},
                {
                    ref: M,
                    message: q,
                    type: J,
                    ...Ee
                } = z;
            ue(n.errors, S, { ...Ee,
                ...N,
                ref: V
            }), f.state.next({
                name: S,
                errors: n.errors,
                isValid: !1
            }), P && P.shouldFocus && V && V.focus && V.focus()
        },
        Ke = (S, N) => mn(S) ? f.values.subscribe({
            next: P => S(U(void 0, N), P)
        }) : U(S, N, !0),
        oe = (S, N = {}) => {
            for (const P of S ? mo(S) : l.mount) l.mount.delete(P), l.array.delete(P), N.keepValue || (Ae(r, P), Ae(o, P)), !N.keepError && Ae(n.errors, P), !N.keepDirty && Ae(n.dirtyFields, P), !N.keepTouched && Ae(n.touchedFields, P), !N.keepIsValidating && Ae(n.validatingFields, P), !t.shouldUnregister && !N.keepDefaultValue && Ae(s, P);
            f.values.next({
                values: { ...o
                }
            }), f.state.next({ ...n,
                ...N.keepDirty ? {
                    isDirty: O()
                } : {}
            }), !N.keepIsValid && b()
        },
        nt = ({
            disabled: S,
            name: N,
            field: P,
            fields: V,
            value: z
        }) => {
            if (St(S) && i.mount || S) {
                const M = S ? void 0 : ke(z) ? $a(P ? P._f : $(V, N)._f) : z;
                ue(o, N, M), j(N, M, !1, !1, !0)
            }
        },
        wt = (S, N = {}) => {
            let P = $(r, S);
            const V = St(N.disabled) || St(e.disabled);
            return ue(r, S, { ...P || {},
                _f: { ...P && P._f ? P._f : {
                        ref: {
                            name: S
                        }
                    },
                    name: S,
                    mount: !0,
                    ...N
                }
            }), l.mount.add(S), P ? nt({
                field: P,
                disabled: St(N.disabled) ? N.disabled : e.disabled,
                name: S,
                value: N.value
            }) : C(S, !0, N.value), { ...V ? {
                    disabled: N.disabled || e.disabled
                } : {},
                ...t.progressive ? {
                    required: !!N.required,
                    min: Ks(N.min),
                    max: Ks(N.max),
                    minLength: Ks(N.minLength),
                    maxLength: Ks(N.maxLength),
                    pattern: Ks(N.pattern)
                } : {},
                name: S,
                onChange: k,
                onBlur: k,
                ref: z => {
                    if (z) {
                        wt(S, N), P = $(r, S);
                        const M = ke(z.value) && z.querySelectorAll && z.querySelectorAll("input,select,textarea")[0] || z,
                            q = aC(M),
                            J = P._f.refs || [];
                        if (q ? J.find(Ee => Ee === M) : M === P._f.ref) return;
                        ue(r, S, {
                            _f: { ...P._f,
                                ...q ? {
                                    refs: [...J.filter(za), M, ...Array.isArray($(s, S)) ? [{}] : []],
                                    ref: {
                                        type: M.type,
                                        name: S
                                    }
                                } : {
                                    ref: M
                                }
                            }
                        }), C(S, !1, void 0, M)
                    } else P = $(r, S, {}), P._f && (P._f.mount = !1), (t.shouldUnregister || N.shouldUnregister) && !(Pv(l.array, S) && i.action) && l.unMount.add(S)
                }
            }
        },
        Tt = () => t.shouldFocusError && go(r, D, l.mount),
        Bt = S => {
            St(S) && (f.state.next({
                disabled: S
            }), go(r, (N, P) => {
                const V = $(r, P);
                V && (N.disabled = V._f.disabled || S, Array.isArray(V._f.refs) && V._f.refs.forEach(z => {
                    z.disabled = V._f.disabled || S
                }))
            }, 0, !1))
        },
        cr = (S, N) => async P => {
            let V;
            P && (P.preventDefault && P.preventDefault(), P.persist && P.persist());
            let z = rt(o);
            if (f.state.next({
                    isSubmitting: !0
                }), t.resolver) {
                const {
                    errors: M,
                    values: q
                } = await R();
                n.errors = M, z = q
            } else await I(r);
            if (Ae(n.errors, "root"), st(n.errors)) {
                f.state.next({
                    errors: {}
                });
                try {
                    await S(z, P)
                } catch (M) {
                    V = M
                }
            } else N && await N({ ...n.errors
            }, P), Tt(), setTimeout(Tt);
            if (f.state.next({
                    isSubmitted: !0,
                    isSubmitting: !1,
                    isSubmitSuccessful: st(n.errors) && !V,
                    submitCount: n.submitCount + 1,
                    errors: n.errors
                }), V) throw V
        },
        Cn = (S, N = {}) => {
            $(r, S) && (ke(N.defaultValue) ? Z(S, rt($(s, S))) : (Z(S, N.defaultValue), ue(s, S, rt(N.defaultValue))), N.keepTouched || Ae(n.touchedFields, S), N.keepDirty || (Ae(n.dirtyFields, S), n.isDirty = N.defaultValue ? O(S, rt($(s, S))) : O()), N.keepError || (Ae(n.errors, S), p.isValid && b()), f.state.next({ ...n
            }))
        },
        Wt = (S, N = {}) => {
            const P = S ? rt(S) : s,
                V = rt(P),
                z = st(S),
                M = z ? s : V;
            if (N.keepDefaultValues || (s = P), !N.keepValues) {
                if (N.keepDirtyValues) {
                    const q = new Set([...l.mount, ...Object.keys(Qs(s, o))]);
                    for (const J of Array.from(q)) $(n.dirtyFields, J) ? ue(M, J, $(o, J)) : Z(J, $(M, J))
                } else {
                    if (ud && ke(S))
                        for (const q of l.mount) {
                            const J = $(r, q);
                            if (J && J._f) {
                                const Ee = Array.isArray(J._f.refs) ? J._f.refs[0] : J._f.ref;
                                if (Sl(Ee)) {
                                    const pe = Ee.closest("form");
                                    if (pe) {
                                        pe.reset();
                                        break
                                    }
                                }
                            }
                        }
                    r = {}
                }
                o = e.shouldUnregister ? N.keepDefaultValues ? rt(s) : {} : rt(M), f.array.next({
                    values: { ...M
                    }
                }), f.values.next({
                    values: { ...M
                    }
                })
            }
            l = {
                mount: N.keepDirtyValues ? l.mount : new Set,
                unMount: new Set,
                array: new Set,
                watch: new Set,
                watchAll: !1,
                focus: ""
            }, i.mount = !p.isValid || !!N.keepIsValid || !!N.keepDirtyValues, i.watch = !!e.shouldUnregister, f.state.next({
                submitCount: N.keepSubmitCount ? n.submitCount : 0,
                isDirty: z ? !1 : N.keepDirty ? n.isDirty : !!(N.keepDefaultValues && !Ln(S, s)),
                isSubmitted: N.keepIsSubmitted ? n.isSubmitted : !1,
                dirtyFields: z ? {} : N.keepDirtyValues ? N.keepDefaultValues && o ? Qs(s, o) : n.dirtyFields : N.keepDefaultValues && S ? Qs(s, S) : N.keepDirty ? n.dirtyFields : {},
                touchedFields: N.keepTouched ? n.touchedFields : {},
                errors: N.keepErrors ? n.errors : {},
                isSubmitSuccessful: N.keepIsSubmitSuccessful ? n.isSubmitSuccessful : !1,
                isSubmitting: !1
            })
        },
        Nn = (S, N) => Wt(mn(S) ? S(o) : S, N);
    return {
        control: {
            register: wt,
            unregister: oe,
            getFieldState: Y,
            handleSubmit: cr,
            setError: ce,
            _executeSchema: R,
            _getWatch: U,
            _getDirty: O,
            _updateValid: b,
            _removeUnmounted: X,
            _updateFieldArray: h,
            _updateDisabledField: nt,
            _getFieldArray: L,
            _reset: Wt,
            _resetDefaultValues: () => mn(t.defaultValues) && t.defaultValues().then(S => {
                Nn(S, t.resetOptions), f.state.next({
                    isLoading: !1
                })
            }),
            _updateFormState: S => {
                n = { ...n,
                    ...S
                }
            },
            _disableForm: Bt,
            _subjects: f,
            _proxyFormState: p,
            _setErrors: E,
            get _fields() {
                return r
            },
            get _formValues() {
                return o
            },
            get _state() {
                return i
            },
            set _state(S) {
                i = S
            },
            get _defaultValues() {
                return s
            },
            get _names() {
                return l
            },
            set _names(S) {
                l = S
            },
            get _formState() {
                return n
            },
            set _formState(S) {
                n = S
            },
            get _options() {
                return t
            },
            set _options(S) {
                t = { ...t,
                    ...S
                }
            }
        },
        trigger: Q,
        register: wt,
        handleSubmit: cr,
        watch: Ke,
        setValue: Z,
        getValues: W,
        reset: Nn,
        resetField: Cn,
        clearErrors: re,
        unregister: oe,
        setError: ce,
        setFocus: (S, N = {}) => {
            const P = $(r, S),
                V = P && P._f;
            if (V) {
                const z = V.refs ? V.refs[0] : V.ref;
                z.focus && (z.focus(), N.shouldSelect && z.select())
            }
        },
        getFieldState: Y
    }
}

function gC(e = {}) {
    const t = A.useRef(),
        n = A.useRef(),
        [r, s] = A.useState({
            isDirty: !1,
            isValidating: !1,
            isLoading: mn(e.defaultValues),
            isSubmitted: !1,
            isSubmitting: !1,
            isSubmitSuccessful: !1,
            isValid: !1,
            submitCount: 0,
            dirtyFields: {},
            touchedFields: {},
            validatingFields: {},
            errors: e.errors || {},
            disabled: e.disabled || !1,
            defaultValues: mn(e.defaultValues) ? void 0 : e.defaultValues
        });
    t.current || (t.current = { ...mC(e),
        formState: r
    });
    const o = t.current.control;
    return o._options = e, dd({
        subject: o._subjects.state,
        next: i => {
            Av(i, o._proxyFormState, o._updateFormState, !0) && s({ ...o._formState
            })
        }
    }), A.useEffect(() => o._disableForm(e.disabled), [o, e.disabled]), A.useEffect(() => {
        if (o._proxyFormState.isDirty) {
            const i = o._getDirty();
            i !== r.isDirty && o._subjects.state.next({
                isDirty: i
            })
        }
    }, [o, r.isDirty]), A.useEffect(() => {
        e.values && !Ln(e.values, n.current) ? (o._reset(e.values, o._options.resetOptions), n.current = e.values, s(i => ({ ...i
        }))) : o._resetDefaultValues()
    }, [e.values, o]), A.useEffect(() => {
        e.errors && o._setErrors(e.errors)
    }, [e.errors, o]), A.useEffect(() => {
        o._state.mount || (o._updateValid(), o._state.mount = !0), o._state.watch && (o._state.watch = !1, o._subjects.state.next({ ...o._formState
        })), o._removeUnmounted()
    }), A.useEffect(() => {
        e.shouldUnregister && o._subjects.values.next({
            values: o._getWatch()
        })
    }, [e.shouldUnregister, o]), A.useEffect(() => {
        t.current && (t.current.watch = t.current.watch.bind({}))
    }, [r]), t.current.formState = _v(r, o), t.current
}
var vC = "Label",
    Vv = x.forwardRef((e, t) => u.jsx(tt.label, { ...e,
        ref: t,
        onMouseDown: n => {
            var s;
            n.target.closest("button, input, select, textarea") || ((s = e.onMouseDown) == null || s.call(e, n), !n.defaultPrevented && n.detail > 1 && n.preventDefault())
        }
    }));
Vv.displayName = vC;
var Uv = Vv;
const yC = Yc("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),
    Bv = x.forwardRef(({
        className: e,
        ...t
    }, n) => u.jsx(Uv, {
        ref: n,
        className: Te(yC(), e),
        ...t
    }));
Bv.displayName = Uv.displayName;
const xC = JE,
    Wv = x.createContext({}),
    ki = ({ ...e
    }) => u.jsx(Wv.Provider, {
        value: {
            name: e.name
        },
        children: u.jsx(rC, { ...e
        })
    }),
    ea = () => {
        const e = x.useContext(Wv),
            t = x.useContext(Hv),
            {
                getFieldState: n,
                formState: r
            } = Jl(),
            s = n(e.name, r);
        if (!e) throw new Error("useFormField should be used within <FormField>");
        const {
            id: o
        } = t;
        return {
            id: o,
            name: e.name,
            formItemId: `${o}-form-item`,
            formDescriptionId: `${o}-form-item-description`,
            formMessageId: `${o}-form-item-message`,
            ...s
        }
    },
    Hv = x.createContext({}),
    Zs = x.forwardRef(({
        className: e,
        ...t
    }, n) => {
        const r = x.useId();
        return u.jsx(Hv.Provider, {
            value: {
                id: r
            },
            children: u.jsx("div", {
                ref: n,
                className: Te("space-y-2", e),
                ...t
            })
        })
    });
Zs.displayName = "FormItem";
const Js = x.forwardRef(({
    className: e,
    ...t
}, n) => {
    const {
        error: r,
        formItemId: s
    } = ea();
    return u.jsx(Bv, {
        ref: n,
        className: Te(r && "text-destructive", e),
        htmlFor: s,
        ...t
    })
});
Js.displayName = "FormLabel";
const eo = x.forwardRef(({ ...e
}, t) => {
    const {
        error: n,
        formItemId: r,
        formDescriptionId: s,
        formMessageId: o
    } = ea();
    return u.jsx(Es, {
        ref: t,
        id: r,
        "aria-describedby": n ? `${s} ${o}` : `${s}`,
        "aria-invalid": !!n,
        ...e
    })
});
eo.displayName = "FormControl";
const wC = x.forwardRef(({
    className: e,
    ...t
}, n) => {
    const {
        formDescriptionId: r
    } = ea();
    return u.jsx("p", {
        ref: n,
        id: r,
        className: Te("text-sm text-muted-foreground", e),
        ...t
    })
});
wC.displayName = "FormDescription";
const to = x.forwardRef(({
    className: e,
    children: t,
    ...n
}, r) => {
    const {
        error: s,
        formMessageId: o
    } = ea(), i = s ? String(s == null ? void 0 : s.message) : t;
    return i ? u.jsx("p", {
        ref: r,
        id: o,
        className: Te("text-sm font-medium text-destructive", e),
        ...n,
        children: i
    }) : null
});
to.displayName = "FormMessage";
const bC = () => {
        const e = gC({
                defaultValues: {
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                }
            }),
            t = async n => {
                console.log("Contact form data:", n)
            };
        return u.jsxs("div", {
            className: "min-h-screen",
            children: [u.jsx(Ev, {}), u.jsxs("div", {
                className: "container mx-auto px-4 py-16",
                children: [u.jsxs("div", {
                    className: "text-center mb-12",
                    children: [u.jsx("h1", {
                        className: "text-4xl font-bold mb-4",
                        children: "Contact Us"
                    }), u.jsx("p", {
                        className: "text-lg text-gray-600 max-w-2xl mx-auto",
                        children: "Get in touch with us. We'd love to hear from you and help you with your investment journey."
                    })]
                }), u.jsxs("div", {
                    className: "grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto",
                    children: [u.jsxs(os, {
                        children: [u.jsx(po, {
                            children: u.jsx(ho, {
                                children: "Send us a Message"
                            })
                        }), u.jsx(is, {
                            children: u.jsx(xC, { ...e,
                                children: u.jsxs("form", {
                                    onSubmit: e.handleSubmit(t),
                                    className: "space-y-6",
                                    children: [u.jsx(ki, {
                                        control: e.control,
                                        name: "name",
                                        rules: {
                                            required: "Name is required"
                                        },
                                        render: ({
                                            field: n
                                        }) => u.jsxs(Zs, {
                                            children: [u.jsx(Js, {
                                                children: "Full Name"
                                            }), u.jsx(eo, {
                                                children: u.jsx(Ui, {
                                                    placeholder: "Enter your full name",
                                                    ...n
                                                })
                                            }), u.jsx(to, {})]
                                        })
                                    }), u.jsx(ki, {
                                        control: e.control,
                                        name: "email",
                                        rules: {
                                            required: "Email is required",
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Invalid email address"
                                            }
                                        },
                                        render: ({
                                            field: n
                                        }) => u.jsxs(Zs, {
                                            children: [u.jsx(Js, {
                                                children: "Email Address"
                                            }), u.jsx(eo, {
                                                children: u.jsx(Ui, {
                                                    type: "email",
                                                    placeholder: "Enter your email address",
                                                    ...n
                                                })
                                            }), u.jsx(to, {})]
                                        })
                                    }), u.jsx(ki, {
                                        control: e.control,
                                        name: "subject",
                                        rules: {
                                            required: "Subject is required"
                                        },
                                        render: ({
                                            field: n
                                        }) => u.jsxs(Zs, {
                                            children: [u.jsx(Js, {
                                                children: "Subject"
                                            }), u.jsx(eo, {
                                                children: u.jsx(Ui, {
                                                    placeholder: "Enter message subject",
                                                    ...n
                                                })
                                            }), u.jsx(to, {})]
                                        })
                                    }), u.jsx(ki, {
                                        control: e.control,
                                        name: "message",
                                        rules: {
                                            required: "Message is required"
                                        },
                                        render: ({
                                            field: n
                                        }) => u.jsxs(Zs, {
                                            children: [u.jsx(Js, {
                                                children: "Message"
                                            }), u.jsx(eo, {
                                                children: u.jsx(Nv, {
                                                    placeholder: "Enter your message here...",
                                                    className: "min-h-[120px]",
                                                    ...n
                                                })
                                            }), u.jsx(to, {})]
                                        })
                                    }), u.jsx(Hn, {
                                        type: "submit",
                                        className: "w-full text-white",
                                        style: {
                                            backgroundColor: "#A1000F"
                                        },
                                        children: "Send Message"
                                    })]
                                })
                            })
                        })]
                    }), u.jsxs("div", {
                        className: "space-y-8",
                        children: [u.jsxs(os, {
                            children: [u.jsx(po, {
                                children: u.jsx(ho, {
                                    children: "Get in Touch"
                                })
                            }), u.jsxs(is, {
                                className: "space-y-6",
                                children: [u.jsxs("div", {
                                    className: "flex items-start space-x-4",
                                    children: [u.jsx(vg, {
                                        style: {
                                            color: "#A1000F"
                                        },
                                        className: "mt-1",
                                        size: 20
                                    }), u.jsxs("div", {
                                        children: [u.jsx("h3", {
                                            className: "font-semibold mb-1",
                                            children: "Address"
                                        }), u.jsxs("p", {
                                            className: "text-gray-600",
                                            children: ["Joe Faraday Street,", u.jsx("br", {}), "Mojisola Onikoyi Estate,", u.jsx("br", {}), "Ikoyi, Lagos State, Nigeria"]
                                        })]
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex items-start space-x-4",
                                    children: [u.jsx(yg, {
                                        style: {
                                            color: "#A1000F"
                                        },
                                        size: 20
                                    }), u.jsxs("div", {
                                        children: [u.jsx("h3", {
                                            className: "font-semibold mb-1",
                                            children: "Phone"
                                        }), u.jsx("p", {
                                            className: "text-gray-600",
                                            children: "+234 809 225 5133"
                                        }), u.jsx("p", {
                                            className: "text-gray-600",
                                            children: "+234 809 999 0864 (WhatsApp)"
                                        })]
                                    })]
                                }), u.jsxs("div", {
                                    className: "flex items-start space-x-4",
                                    children: [u.jsx(gg, {
                                        style: {
                                            color: "#A1000F"
                                        },
                                        size: 20
                                    }), u.jsxs("div", {
                                        children: [u.jsx("h3", {
                                            className: "font-semibold mb-1",
                                            children: "Email"
                                        }), u.jsx("p", {
                                            className: "text-gray-600",
                                            children: "invest@gvestglobal.com"
                                        })]
                                    })]
                                })]
                            })]
                        }), u.jsxs(os, {
                            children: [u.jsx(po, {
                                children: u.jsx(ho, {
                                    children: "Business Hours"
                                })
                            }), u.jsx(is, {
                                children: u.jsxs("div", {
                                    className: "space-y-2",
                                    children: [u.jsxs("div", {
                                        className: "flex justify-between",
                                        children: [u.jsx("span", {
                                            children: "Monday - Friday"
                                        }), u.jsx("span", {
                                            children: "9:00 AM - 6:00 PM"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "flex justify-between",
                                        children: [u.jsx("span", {
                                            children: "Saturday"
                                        }), u.jsx("span", {
                                            children: "10:00 AM - 4:00 PM"
                                        })]
                                    }), u.jsxs("div", {
                                        className: "flex justify-between",
                                        children: [u.jsx("span", {
                                            children: "Sunday"
                                        }), u.jsx("span", {
                                            children: "Closed"
                                        })]
                                    })]
                                })
                            })]
                        })]
                    })]
                })]
            }), u.jsx(Cv, {})]
        })
    },
    mp = () => (x.useEffect(() => {
        window.location.replace("https://gvest-dinner.vercel.app/")
    }, []), u.jsx("div", {
        className: "min-h-screen flex items-center justify-center",
        children: u.jsxs("div", {
            className: "text-center",
            children: [u.jsx("p", {
                className: "text-lg",
                children: "Redirecting to Investor Dinner..."
            }), u.jsxs("p", {
                className: "text-sm text-gray-600 mt-2",
                children: ["If you're not redirected automatically,", u.jsx("a", {
                    href: "https://gvest-dinner.vercel.app/",
                    className: "text-blue-600 hover:underline ml-1",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: "click here"
                })]
            })]
        })
    })),
    SC = () => {
        const e = qo();
        return x.useEffect(() => {
            console.error("404 Error: User attempted to access non-existent route:", e.pathname)
        }, [e.pathname]), u.jsx("div", {
            className: "min-h-screen flex items-center justify-center bg-gray-100",
            children: u.jsxs("div", {
                className: "text-center",
                children: [u.jsx("h1", {
                    className: "text-4xl font-bold mb-4",
                    children: "404"
                }), u.jsx("p", {
                    className: "text-xl text-gray-600 mb-4",
                    children: "Oops! Page not found"
                }), u.jsx("a", {
                    href: "/",
                    className: "text-blue-500 hover:text-blue-700 underline",
                    children: "Return to Home"
                })]
            })
        })
    },
    EC = new zS,
    CC = () => u.jsx(VS, {
        client: EC,
        children: u.jsxs(gS, {
            children: [u.jsx(hw, {}), u.jsx(Bw, {}), u.jsx(DE, {
                children: u.jsxs(RE, {
                    children: [u.jsx(Ir, {
                        path: "/",
                        element: u.jsx(qE, {})
                    }), u.jsx(Ir, {
                        path: "/contact",
                        element: u.jsx(bC, {})
                    }), u.jsx(Ir, {
                        path: "/investor-dinner",
                        element: u.jsx(mp, {})
                    }), u.jsx(Ir, {
                        path: "/dinner",
                        element: u.jsx(mp, {})
                    }), u.jsx(Ir, {
                        path: "*",
                        element: u.jsx(SC, {})
                    })]
                })
            })]
        })
    });
Im(document.getElementById("root")).render(u.jsx(CC, {}));