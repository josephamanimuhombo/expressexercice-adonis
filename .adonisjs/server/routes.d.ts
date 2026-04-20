import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'livres.index': { paramsTuple?: []; params?: {} }
    'livres.create': { paramsTuple?: []; params?: {} }
    'livres.store': { paramsTuple?: []; params?: {} }
    'livres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'avis.create': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'avis.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'livres.index': { paramsTuple?: []; params?: {} }
    'livres.create': { paramsTuple?: []; params?: {} }
    'livres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'avis.create': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'livres.index': { paramsTuple?: []; params?: {} }
    'livres.create': { paramsTuple?: []; params?: {} }
    'livres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'avis.create': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'livres.store': { paramsTuple?: []; params?: {} }
    'avis.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}