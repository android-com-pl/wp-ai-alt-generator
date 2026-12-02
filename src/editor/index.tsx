import type { BlockEdit } from '@wordpress/block-editor';
import type { ComponentProps, ComponentType } from 'react';
import { addFilter } from '@wordpress/hooks';
import GalleryBlockInspectorControls from './components/GalleryBlockInspectorControls';
import ImageBlockInspectorControls from './components/ImageBlockInspectorControls';

type BlockEditProps = ComponentProps<typeof BlockEdit>;

const withGenerateAltButton =
  (BlockEdit: ComponentType<BlockEditProps>) => (props: BlockEditProps) => {
    const { clientId, name, attributes, setAttributes } = props as
      | BlockProps<'*', any>
      | ImageBlockProps
      | GalleryBlockProps;

    if (name === 'core/image') {
      return (
        <>
          <BlockEdit {...props} />
          <ImageBlockInspectorControls
            attributes={attributes}
            setAttributes={setAttributes}
          />
        </>
      );
    }

    if (name === 'core/gallery') {
      return (
        <>
          <BlockEdit {...props} />
          <GalleryBlockInspectorControls clientId={clientId} />
        </>
      );
    }

    return <BlockEdit {...props} />;
  };

addFilter(
  'editor.BlockEdit',
  'acpl/ai-alt-generator',
  withGenerateAltButton,
  20,
);
