Promise.prototype.finally = callback => {
  let P = this.contructor;
  return this.then(
    value => {
      return P.resolve(callback).then(() => value);
    },
    err => {
      return P.resolve(callback).then(() => {
        throw err;
      });
    }
  );
};
