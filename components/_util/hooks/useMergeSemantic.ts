import type { ComputedRef, CSSProperties, Ref } from 'vue';
import { computed, unref } from 'vue';
import classNames from '../classNames';

export type SemanticClassNames<Name extends string = string> = Partial<Record<Name, string>>;
export type SemanticStyles<Name extends string = string> = Partial<Record<Name, CSSProperties>>;

export type MaybeSemanticFn<T, Props = any> = T | ((info: { props: Props }) => T) | undefined;

export type SemanticClassNamesType<
  Props = any,
  Name extends string = string,
  Extra extends Record<string, any> = Record<never, never>,
> =
  | (SemanticClassNames<Name> & Partial<Extra>)
  | ((info: { props: Props }) => SemanticClassNames<Name> & Partial<Extra>);

export type SemanticStylesType<
  Props = any,
  Name extends string = string,
  Extra extends Record<string, any> = Record<never, never>,
> =
  | (SemanticStyles<Name> & Partial<Extra>)
  | ((info: { props: Props }) => SemanticStyles<Name> & Partial<Extra>);

export type MaybeRefOrGetter<T> = T | Ref<T> | ComputedRef<T> | (() => T);

export interface SemanticSchema {
  _default?: string;
  [key: string]: SemanticSchema | string | undefined;
}

function isPlainObject(val: unknown): val is Record<string, any> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function unwrapValue<T>(source: MaybeRefOrGetter<T>): T {
  return typeof source === 'function' ? (source as () => T)() : unref(source);
}

/**
 * Fill object structure by schema, initializing empty objects for keys with `_default` property.
 */
export function fillObjectBySchema<T extends Record<string, any> = Record<string, any>>(
  obj: Record<string, any> | undefined,
  schema: SemanticSchema,
): T {
  const newObj: Record<string, any> = { ...obj };
  Object.keys(schema).forEach(key => {
    if (key === '_default') return;
    const keySchema = schema[key];
    if (!isPlainObject(keySchema)) return;
    if (keySchema._default) {
      newObj[key] ||= {};
    } else {
      newObj[key] = fillObjectBySchema(newObj[key], keySchema);
    }
  });
  return newObj as T;
}

/**
 * Resolve a static semantic object OR a functional semantic callback `(info: { props }) => ...`.
 */
export function resolveSemantic<T = any, Props = any>(
  value: MaybeSemanticFn<T, Props>,
  info: { props: Props },
): T | undefined {
  if (typeof value === 'function') {
    return (value as (info: { props: Props }) => T)(info);
  }
  return value;
}

export const resolveStyleOrClass = resolveSemantic;

/**
 * Deeply merge semantic classNames objects (supports both flat keys and nested objects like `popup: { root }`).
 */
export function mergeClassNames<T extends Record<string, any> = Record<string, any>>(
  ...list: (Partial<T> | undefined)[]
): T {
  const result: Record<string, any> = {};
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    for (const key of Object.keys(item)) {
      const curVal = item[key];
      if (curVal === undefined || curVal === null || curVal === '') continue;
      const accVal = result[key];
      if (isPlainObject(curVal)) {
        result[key] = mergeClassNames(
          isPlainObject(accVal)
            ? accVal
            : typeof accVal === 'string'
            ? { root: accVal }
            : undefined,
          curVal,
        );
      } else if (isPlainObject(accVal) && typeof curVal === 'string') {
        result[key] = mergeClassNames(accVal, { root: curVal });
      } else {
        const merged = classNames(typeof accVal === 'string' ? accVal : undefined, curVal);
        if (merged) {
          result[key] = merged;
        }
      }
    }
  }
  return result as T;
}

/**
 * Schema-aware semantic classNames merger (aligned with upstream antd #59223).
 */
export function mergeClassNamesBySchema<T extends Record<string, any> = Record<string, any>>(
  schema: SemanticSchema = {},
  ...list: (Partial<T> | undefined)[]
): T {
  return list
    .filter((item): item is Partial<T> => Boolean(item) && typeof item === 'object')
    .reduce<Record<string, any>>((acc, cur) => {
      Object.keys(cur).forEach(key => {
        const keySchema = schema[key];
        const curVal = cur[key];
        if (isPlainObject(keySchema)) {
          if (isPlainObject(curVal)) {
            acc[key] = mergeClassNamesBySchema(
              keySchema,
              isPlainObject(acc[key]) ? acc[key] : undefined,
              curVal,
            );
          } else {
            const { _default: defaultField } = keySchema;
            if (defaultField) {
              acc[key] = isPlainObject(acc[key]) ? { ...acc[key] } : {};
              const merged = classNames(acc[key][defaultField], curVal);
              if (merged) {
                acc[key][defaultField] = merged;
              }
            } else if (curVal) {
              acc[key] = classNames(typeof acc[key] === 'string' ? acc[key] : undefined, curVal);
            }
          }
        } else if (isPlainObject(curVal)) {
          acc[key] = mergeClassNames(isPlainObject(acc[key]) ? acc[key] : undefined, curVal);
        } else if (curVal !== undefined && curVal !== null && curVal !== '') {
          const merged = classNames(typeof acc[key] === 'string' ? acc[key] : undefined, curVal);
          if (merged) {
            acc[key] = merged;
          }
        }
      });
      return acc;
    }, {}) as T;
}

function mergeStyleObjects(
  acc: Record<string, any>,
  cur: Record<string, any>,
): Record<string, any> {
  const merged: Record<string, any> = { ...acc };
  for (const key of Object.keys(cur)) {
    const curVal = cur[key];
    const accVal = merged[key];
    if (isPlainObject(curVal)) {
      merged[key] = mergeStyleObjects(isPlainObject(accVal) ? accVal : {}, curVal);
    } else if (curVal === undefined) {
      // Preserve inherited nested semantic slot when local slot is `undefined`
      // (e.g. `{ root: undefined }`), while preserving explicit CSS property resets
      // (e.g. `{ color: undefined }` overriding `{ color: 'red' }`).
      if (!isPlainObject(accVal) && key in merged) {
        merged[key] = undefined;
      }
    } else {
      merged[key] = curVal;
    }
  }
  return merged;
}

/**
 * Deeply merge semantic styles objects (supports both flat CSSProperties and nested objects like `popup: { root: CSSProperties }`).
 */
export function mergeStyles<T extends Record<string, any> = Record<string, any>>(
  ...list: (Partial<T> | undefined)[]
): T {
  let result: Record<string, any> = {};
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    result = mergeStyleObjects(result, item);
  }
  return result as T;
}

/**
 * Schema-aware semantic styles merger (aligned with upstream antd #59223).
 */
export function mergeStylesBySchema<T extends Record<string, any> = Record<string, any>>(
  schema: SemanticSchema = {},
  ...list: (Partial<T> | undefined)[]
): T {
  return list
    .filter((item): item is Partial<T> => Boolean(item) && typeof item === 'object')
    .reduce<Record<string, any>>((acc, cur) => {
      Object.keys(cur).forEach(key => {
        const keySchema = schema[key];
        const hasNestedStyleSchema =
          isPlainObject(keySchema) &&
          Object.keys(keySchema).some(schemaKey => schemaKey !== '_default');
        const accVal = acc[key];
        const curVal = cur[key];
        if (hasNestedStyleSchema) {
          acc[key] = mergeStylesBySchema(
            keySchema,
            isPlainObject(accVal) ? accVal : undefined,
            isPlainObject(curVal) ? curVal : undefined,
          );
        } else if (accVal !== undefined || curVal !== undefined) {
          acc[key] = {
            ...(isPlainObject(accVal) ? accVal : undefined),
            ...(isPlainObject(curVal) ? curVal : undefined),
          };
        }
      });
      return acc;
    }, {}) as T;
}

/**
 * Non-reactive helper to resolve and merge classNames & styles from multiple sources
 * (e.g., ConfigProvider context + component props). Safe to call inside render functions.
 */
export function mergeSemantic<
  ClassNamesType extends Record<string, any> = Record<string, any>,
  StylesType extends Record<string, any> = Record<string, any>,
  Props = any,
>(
  classNamesList: (MaybeSemanticFn<ClassNamesType, Props> | undefined)[],
  stylesList: (MaybeSemanticFn<StylesType, Props> | undefined)[],
  info: { props: Props },
  schema?: SemanticSchema,
): [ClassNamesType, StylesType] {
  const resolvedClassNames = classNamesList.map(item => resolveSemantic(item, info));
  const resolvedStyles = stylesList.map(item => resolveSemantic(item, info));
  if (!schema) {
    return [
      mergeClassNames<ClassNamesType>(...resolvedClassNames),
      mergeStyles<StylesType>(...resolvedStyles),
    ];
  }
  return [
    fillObjectBySchema<ClassNamesType>(
      mergeClassNamesBySchema<ClassNamesType>(schema, ...resolvedClassNames),
      schema,
    ),
    fillObjectBySchema<StylesType>(
      mergeStylesBySchema<StylesType>(schema, ...resolvedStyles),
      schema,
    ),
  ];
}

/**
 * Reactive Vue composable to resolve & merge static or functional `(info: { props }) => ...`
 * semantic `classNames` and `styles` from multiple sources (context + component props).
 */
export function useMergeSemantic<
  ClassNamesType extends Record<string, any> = Record<string, any>,
  StylesType extends Record<string, any> = Record<string, any>,
  Props = any,
>(
  classNamesList: MaybeRefOrGetter<
    (MaybeSemanticFn<ClassNamesType, Props> | Ref<MaybeSemanticFn<ClassNamesType, Props>>)[]
  >,
  stylesList: MaybeRefOrGetter<
    (MaybeSemanticFn<StylesType, Props> | Ref<MaybeSemanticFn<StylesType, Props>>)[]
  >,
  info: MaybeRefOrGetter<{ props: Props }>,
  schema?: MaybeRefOrGetter<SemanticSchema | undefined>,
): [ComputedRef<ClassNamesType>, ComputedRef<StylesType>] {
  const mergedClassNames = computed<ClassNamesType>(() => {
    const resolvedInfo = unwrapValue(info);
    const list = unwrapValue(classNamesList);
    const resolvedSchema = schema !== undefined ? unwrapValue(schema) : undefined;
    const resolved = list.map(item => resolveSemantic(unref(item), resolvedInfo));
    if (!resolvedSchema) {
      return mergeClassNames<ClassNamesType>(...resolved);
    }
    return fillObjectBySchema<ClassNamesType>(
      mergeClassNamesBySchema<ClassNamesType>(resolvedSchema, ...resolved),
      resolvedSchema,
    );
  });

  const mergedStyles = computed<StylesType>(() => {
    const resolvedInfo = unwrapValue(info);
    const list = unwrapValue(stylesList);
    const resolvedSchema = schema !== undefined ? unwrapValue(schema) : undefined;
    const resolved = list.map(item => resolveSemantic(unref(item), resolvedInfo));
    if (!resolvedSchema) {
      return mergeStyles<StylesType>(...resolved);
    }
    return fillObjectBySchema<StylesType>(
      mergeStylesBySchema<StylesType>(resolvedSchema, ...resolved),
      resolvedSchema,
    );
  });

  return [mergedClassNames, mergedStyles];
}

export default useMergeSemantic;
