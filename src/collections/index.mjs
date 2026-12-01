import { parseNum } from "../numbers/index.mjs"

function arrayChunk(myArray, chunk_size) {
  const results = []

  while (myArray.length) {
    results.push(myArray.splice(0, chunk_size))
  }

  return results
}

function arraySum(a) {
  return a.reduce((x, y) => x + y, 0)
}

function arrayRemove(a, element) {
  const index = a.indexOf(element)
  if (index > -1) {
    return a.splice(index, 1)
  }
  return []
}

function _deepGet(obj, path) {
  return path.split(".").reduce((prev, curr) => (prev ? prev[curr] : undefined), obj || self)
}

function collMatches(coll, params) {
  const fdata = coll.filter((d) => {
    const _pflds = Object.keys(params)
    let valids = 0
    let eqs = 0
    for (const idx in _pflds) {
      const fld = _pflds[idx]
      if (d[fld] !== undefined) {
        valids += 1
        if (d[fld] === params[fld]) {
          eqs += 1
        } else {
          if (Array.isArray(params[fld])) {
            if (params[fld].indexOf(d[fld]) >= 0) {
              eqs += 1
            }
          }
        }
      }
    }
    return eqs === valids
  })
  return fdata
}

function collSort(coll, by, order, locale) {
  if (by === undefined) {
    return coll
  }
  const ft = order === "desc" ? -1 : 1
  const collator = new Intl.Collator(locale, { sensitivity: "accent" })
  return coll.slice().sort((a, b) => {
    let av, bv

    if (by && typeof by === "object") {
      av = _deepGet(a, by.field)
      bv = _deepGet(b, by.field)
      av = by.map[av] || ""
      bv = by.map[bv] || ""
    } else if (typeof by === "function") {
      av = by(a) || ""
      bv = by(b) || ""
    } else {
      av = _deepGet(a, by)
      bv = _deepGet(b, by)
    }
    if (typeof av === "string" && typeof bv === "string") {
      return collator.compare(av, bv) * ft
    }

    if (av < bv) return -1 * ft
    if (av > bv) return 1 * ft
    return 0
  })
}

/*
https://stackoverflow.com/a/10124053

(function(){
  if (typeof Object.defineProperty === 'function'){
    try{Object.defineProperty(Array.prototype,'sortBy',{value:sb}); }catch(e){}
  }
  if (!Array.prototype.sortBy) Array.prototype.sortBy = sb;

  function sb(f){
    for (var i=this.length;i;){
      var o = this[--i];
      this[i] = [].concat(f.call(o,o,i),o);
    }
    this.sort(function(a,b){
      for (var i=0,len=a.length;i<len;++i){
        if (a[i]!=b[i]) return a[i]<b[i]?-1:1;
      }
      return 0;
    });
    for (var i=this.length;i;){
      this[--i]=this[i][this[i].length-1];
    }
    return this;
  }
})();

*/

function collMaxBy(coll, fld) {
  let m = -99999
  coll.forEach((c) => {
    if (c[fld] !== undefined) m = Math.max(m, c[fld])
  })
  return coll.find((c) => c[fld] === m)
}

function collTotalBy(arr, field) {
  let f = parseFloat(0)
  arr.forEach((d) => {
    f += parseNum(d[field])
  })
  return f
}

export { arrayChunk, arrayRemove, arraySum, collMatches, collMaxBy, collSort, collTotalBy }
