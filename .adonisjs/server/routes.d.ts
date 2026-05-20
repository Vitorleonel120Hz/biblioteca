import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'access_tokens.store': { paramsTuple?: []; params?: {} }
    'access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'user.index': { paramsTuple?: []; params?: {} }
    'user.create': { paramsTuple?: []; params?: {} }
    'user.store': { paramsTuple?: []; params?: {} }
    'user.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.index': { paramsTuple?: []; params?: {} }
    'livro.create': { paramsTuple?: []; params?: {} }
    'livro.store': { paramsTuple?: []; params?: {} }
    'livro.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'access_tokens.store': { paramsTuple?: []; params?: {} }
    'user.store': { paramsTuple?: []; params?: {} }
    'livro.store': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'user.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'user.index': { paramsTuple?: []; params?: {} }
    'user.create': { paramsTuple?: []; params?: {} }
    'user.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.index': { paramsTuple?: []; params?: {} }
    'livro.create': { paramsTuple?: []; params?: {} }
    'livro.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'user.index': { paramsTuple?: []; params?: {} }
    'user.create': { paramsTuple?: []; params?: {} }
    'user.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.index': { paramsTuple?: []; params?: {} }
    'livro.create': { paramsTuple?: []; params?: {} }
    'livro.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'user.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'user.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'livro.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}